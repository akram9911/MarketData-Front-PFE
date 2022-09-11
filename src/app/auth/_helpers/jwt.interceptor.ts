// import { Injectable } from '@angular/core';
// import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse } from '@angular/common/http';
// import { AuthenticationService } from "../services/authentication.service";
// import { Observable, throwError, BehaviorSubject } from 'rxjs';
// import { catchError, filter, take, switchMap } from 'rxjs/operators';
// import * as moment from 'moment';

// @Injectable()
// export class JwtInterceptor implements HttpInterceptor {

//   private isRefreshing = false;
//   private refreshTokenSubject: BehaviorSubject<any> = new BehaviorSubject<any>(null);

//   constructor(public authService: AuthenticationService) { }

//   intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

//     const currentToken=this.authService.getJwtToken();
//     //handle authenticated request
//     if (currentToken && !moment().isAfter(this.authService.currentUserValue.expiresIn)) {
//       request = this.addToken(request, currentToken);
//     }
//     //Token Expired
//     else if (currentToken && moment().isAfter(this.authService.currentUserValue.expiresIn))
//     {
//       return this.handle401Error(request, next);
//     }

//     return next.handle(request).pipe(catchError(error => {
//       // if (error instanceof HttpErrorResponse && error.status === 401) {
//       //   return this.handle401Error(request, next);
//       // } else {
//         return throwError(error);
//       // }
//     }));
//   }

//   private addToken(request: HttpRequest<any>, token: string) {
//     return request.clone({
//       setHeaders: {
//         'Authorization': `Bearer ${token}`
//       }
//     });
//   }

//   private handle401Error(request: HttpRequest<any>, next: HttpHandler) {
//     const user = this.authService.currentUserValue;
//     if (!this.isRefreshing) {
//       this.isRefreshing = true;
//       this.refreshTokenSubject.next(null);

//       return this.authService.refreshToken().pipe(
//         switchMap((token: any) => {
//           this.isRefreshing = false;
//           user.token = token.access_token;
//           user.refreshToken = token.refresh_token;
//           user.expiresIn = moment().add(token.expires_in, "seconds");
//           localStorage.setItem("currentUser", JSON.stringify(user));

//           // const u = this.authService.currentUserValue;
//           //           u.token = token.access_token;
//           //           u.refreshToken = token.refresh_token;
//           //           u.expiresIn = moment().add(token.expires_in, "seconds");
//           //           localStorage.setItem("currentUser", JSON.stringify(u));
//           this.refreshTokenSubject.next(user);
//           return next.handle(this.addToken(request, token.access_token));
//         }));

//     } else {
//       return this.refreshTokenSubject.pipe(
//         filter(token => token != null),
//         take(1),
//         switchMap(jwt => {
//           return next.handle(this.addToken(request, jwt));
//         }));
//     }
//   }
// }


import { HTTP_INTERCEPTORS, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpHandler, HttpRequest } from '@angular/common/http';

// import { TokenStorageService } from '../_services/token-storage.service';
// import { AuthService } from '../_services/auth.service';
 import { AuthenticationService } from "../services/authentication.service";

import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, filter, switchMap, take } from 'rxjs/operators';
import * as moment from 'moment';
import { LocalUser } from '../models/user.model';

// // const TOKEN_HEADER_KEY = 'Authorization';        // for Spring Boot back-end
// const TOKEN_HEADER_KEY = 'x-access-token';          // for Node.js Express back-end

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  private isRefreshing = false;
  private refreshTokenSubject: BehaviorSubject<any> = new BehaviorSubject<any>(null);

  constructor(private authService: AuthenticationService) { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<Object>> {
    let authReq = req;
    const token = this.authService.getJwtToken();
    if (token != null) {
      authReq = this.addTokenHeader(req, token);
    }

    return next.handle(authReq).pipe(catchError(error => {
      if (error instanceof HttpErrorResponse && !authReq.url.includes('/token') && error.status === 401 && moment().isAfter(this.authService.currentUserValue.expiresIn)) {
        return this.handle401Error(authReq, next);
      }

      return throwError(error);
    }));
  }

  private handle401Error(request: HttpRequest<any>, next: HttpHandler) {
    if (!this.isRefreshing) {
      this.isRefreshing = true;
      this.refreshTokenSubject.next(null);
        return this.authService.refreshToken().pipe(
          switchMap((token: any) => {
            this.isRefreshing = false;
                 const user = this.authService.currentUserValue;
                 const u = new LocalUser();
                 u.Id = user.Id;
                 u.firstName = user.firstName;
                 u.lastName = user.lastName;
                 u.username = user.username;
                 u.email = user.email;
                 u.QR=user.QR;
                 u.AD=user.AD;
                 u.token = token.access_token;
                 u.refreshToken = token.refresh_token;
                 u.expiresIn = moment().add(token.expires_in, "seconds");
           u.claims = user.claims;
           u.projects = user.projects;
          
           
           localStorage.setItem("currentUser", JSON.stringify(u));

            this.refreshTokenSubject.next(token.access_token);
            this.authService.currentUserSubject.next(u);
            return next.handle(this.addTokenHeader(request, token.access_token));
          }),
          catchError((err) => {
            this.isRefreshing = false;
            
            this.authService.logout();
            return throwError(err);
          })
        );
    }

    return this.refreshTokenSubject.pipe(
      filter(token => token !== null),
      take(1),
      switchMap((token) => next.handle(this.addTokenHeader(request, token)))
    );
  }

  private addTokenHeader(request: HttpRequest<any>, token: string) {

     return request.clone({
       setHeaders: {
        'Authorization': `Bearer ${token}`
      }
   });

  }
}

// export const authInterceptorProviders = [
//   { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
// ];