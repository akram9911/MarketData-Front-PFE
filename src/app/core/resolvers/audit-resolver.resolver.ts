import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import {
  ActivatedRouteSnapshot,
  Resolve,
  RouterStateSnapshot,
} from "@angular/router";
import { Observable, of } from "rxjs";
import { catchError, mergeMap } from "rxjs/operators";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { ApiService } from "../services/api.service";
import { EnvService } from "../services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class AuditLabelsResolver implements Resolve<any> {
  connectedUser;
  constructor(
    private service: AuditLabelService,
    private authService: AuthenticationService
  ) {
    this.connectedUser = this.authService.currentUserValue;
  }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.service
      .GetAll(route.data["project"], route.data["entity"])
      .pipe(
        catchError((error) => {
          return [];
        }),
        mergeMap((res) => {
          if (res) {
            return of(res);
          } else {
            return [];
          }
        })
      );
  }
}

@Injectable({
  providedIn: "root",
})
export class AuditLabelService extends ApiService<any> {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
  }

  public GetAll(projectName: string, entity: any): Observable<string[]> {
    this.loadApiUrlDynamically(projectName);
    return this.getAnyList("/Configs/Properties?entity=" + entity);
  }
}
