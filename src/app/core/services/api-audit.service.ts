import { Injectable } from "@angular/core";
import { HttpHeaders, HttpClient, HttpParams } from "@angular/common/http";
import { Observable, throwError } from "rxjs";

import { catchError } from "rxjs/operators";
import { IModelAudit } from "../models/model-audit";
import { environment } from "src/environments/environment";
import { IdNotFoundError } from "../exceptions/idnotfounderror";
import { EnvService } from "./settings/env.service";

@Injectable()
export class ApiAuditService<T extends IModelAudit> {
  private headers: HttpHeaders;

  public api_url = "";

  constructor(protected http: HttpClient, protected envService: EnvService) {
    this.headers = new HttpHeaders()
      .set("Content-Type", "application/json")
      .set("Accept", "application/json");
  }

  /**
   * This async method loads the api url dynamically using the Dep$ Observable, it needs to be called
   * in every service constructor that extends ApiService
   * @param projectName  : the releated project to load
   */
  async loadApiUrlDynamically(projectName: string) {
    await this.envService.Deps$.subscribe((res) => {
      this.api_url = res.PlatformEnvironmentEndPoints.find(
        (x) => x.Project.Name == projectName
      ).UrlEndPoint.trimRight();
    });
  }

  protected formatErrors(error: any) {
    // TODO :: throw observal exception
    if (error.statusText == "IdNotFoundException") {
      let ex: IdNotFoundError = new IdNotFoundError(error.error);
      //return of([]);
    }
    return throwError(error.error);
  }

  protected get(
    path: string,
    params: HttpParams = new HttpParams()
  ): Observable<T> {
    return this.http
      .get<T>(`${this.api_url}${path}`, {
        headers: this.headers,
        params: params,
      })
      .pipe(catchError(this.formatErrors));
  }

  protected getList(
    path: string,
    params: HttpParams = new HttpParams()
  ): Observable<T[]> {
    return this.http
      .get<T[]>(`${this.api_url}${path}`, {
        headers: this.headers,
        params: params,
      })
      .pipe(catchError(this.formatErrors));
  }

  protected put(path: string, body: Object = {}): Observable<any> {
    return this.http
      .put<any>(`${this.api_url}${path}`, JSON.stringify(body), {
        headers: this.headers,
      })
      .pipe(catchError(this.formatErrors));
  }
}
