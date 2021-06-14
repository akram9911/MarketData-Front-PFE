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
import { ApiService } from "../services/api.service";
import { EnvService } from "../services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class AuditLabelsResolver implements Resolve<any> {
  constructor(private service: AuditLabelService) {}

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    //TODO : Add correct endpoint and add model name param
    const entity = route.data["entity"];

    return this.service
      .GetAll(route.data["envurl"] + "/Configs/Properties?entity=" + entity)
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

  public GetAll(path: string): Observable<string[]> {
    return this.getAnyList(path);
  }
}
