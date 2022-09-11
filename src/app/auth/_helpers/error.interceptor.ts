import { ToastService } from "./../../core/ui/services/toast.service";
import { Injectable } from "@angular/core";
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
} from "@angular/common/http";
import { Observable, throwError } from "rxjs";
import { catchError } from "rxjs/operators";
import { AuthenticationService } from "../services/authentication.service";
import { JwtInterceptor } from "./jwt.interceptor";
import { Router, RouterStateSnapshot } from "@angular/router";
import * as moment from "moment";
import { MatSnackBar } from "@angular/material/snack-bar";

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(
    private authenticationService: AuthenticationService,
    private _notification: MatSnackBar,
    private router: Router,
    private toast: ToastService
  ) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((err) => {
        if (err.status === 401) {
           if (
             this.authenticationService.currentUserValue != null &&
             moment().isAfter(
               this.authenticationService.currentUserValue.expiresIn
             )
           ) {
            this._notification.open(
              "Token expired! Refreshing token...",
              "Ok",
              {
                duration: 5000,
              }
            );
            const error = err.error.message || err.statusText;
            return throwError(err);
          } else 
          if (this.authenticationService.currentUserValue != null) {
            this._notification.open(
              "Vous n'êtes pas autorisé(e) pour effectuer cette opération !",
              "Ok",
              {
                duration: 5000,
              }
            );
            const error = err.error.message || err.statusText;
            return throwError(err);
          } else {
            this.router.navigate(["/not-authorized"], {});
            this._notification.open(
              "Vous n'êtes pas autorisé(e) pour effectuer cette opération !",
              "Ok",
              {
                duration: 5000,
              }
            );
            const error = err.error.message || err.statusText;
            return throwError(err);
          }
        }
        if (err.status === 404) {
          const error =
            err.error.message || err.error.Message || err.statusText;
          return throwError(err);
        } else {
          let error = err.error.message || err.error.Message || err.statusText;        
          this.toast.Open(err.status, err.error);
          return throwError(err);
        }
      })
    );
  }
}
