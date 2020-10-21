import { ToastService } from "./../../core/ui/services/toast.service";
import { ErrorDialogService } from "./../../core/errors/error-dialog.service";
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
import { MatSnackBar } from "@angular/material";
import { Router, RouterStateSnapshot } from "@angular/router";
import * as moment from "moment";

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
            let interc = new JwtInterceptor(this.authenticationService);
            return interc.handle401Error(request, next);
          } else if (this.authenticationService.currentUserValue != null) {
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
          const error =
            err.error.message || err.error.Message || err.statusText;
          this.toast.Open(err.status, error ?? JSON.stringify(err));
          return throwError(err);
        }
      })
    );
  }
}
