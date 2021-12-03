import { Injectable } from "@angular/core";
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse,
} from "@angular/common/http";
import { Observable, BehaviorSubject, throwError } from "rxjs";
import { AuthenticationService } from "../services/authentication.service";
import * as moment from "moment";
import { switchMap, catchError, filter, take } from "rxjs/operators";

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  private refreshFlag = false;
  private refreshTokenSubject: BehaviorSubject<any> = new BehaviorSubject<any>(
    null
  );

  constructor(private authenticationService: AuthenticationService) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    // add authorization header with jwt token if available
    const currentUser = this.authenticationService.currentUserValue;
    if (currentUser && currentUser.token) {
      request = this.addBearerToken(request, currentUser.token);
    }
    return next.handle(request).pipe(
      catchError((err) => {
        if (err instanceof HttpErrorResponse && err.status == 401) {
          return this.handle401Error(request, next);
        } else {
          return throwError(err);
        }
      })
    );
  }

  private addBearerToken(request: HttpRequest<any>, token: string) {
    return request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  // handle refresh token
  public handle401Error(request: HttpRequest<any>, next: HttpHandler) {
    console.log("Refresh Token");
    if (!this.refreshFlag) {
      this.refreshFlag = true;
      this.refreshTokenSubject.next(null);

      return this.authenticationService.refreshToken().pipe(
        switchMap((token: any) => {
          this.refreshFlag = false;

          const u = this.authenticationService.currentUserValue;
          u.token = token.access_token;
          u.refreshToken = token.refresh_token;
          u.expiresIn = moment().add(token.expires_in, "seconds");
          localStorage.setItem("currentUser", JSON.stringify(u));

          this.refreshTokenSubject.next(token.access_token);
          return next.handle(this.addBearerToken(request, token.access_token));
        })
      );
    } else {
      return this.refreshTokenSubject.pipe(
        filter((token) => token != null),
        take(1),
        switchMap((jwt) => {
          return next.handle(this.addBearerToken(request, jwt));
        })
      );
    }
  }
}
