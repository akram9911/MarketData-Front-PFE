import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import { Version } from "../models/version.model";
import * as Routes from "../../helpers/routes";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class VersionService extends ApiService<Version> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("platformdocs");
  }

  public GetAll(): Observable<Version[]> {
    return super.getList(Routes.api_versions_prefix);
  }

  public GetById(id: number): Observable<Version> {
    return super.get(Routes.api_versions_prefix + id);
  }

  public Add(model: Version): Observable<Version> {
    return super.post(Routes.api_versions_prefix, model);
  }

  public Update(id: number, model: Version): Observable<any> {
    return super.put(Routes.api_versions_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return super.delete(Routes.api_versions_prefix + id);
  }
}
