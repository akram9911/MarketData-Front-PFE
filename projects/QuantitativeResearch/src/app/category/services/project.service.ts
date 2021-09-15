import { Injectable } from "@angular/core";
import { Project } from "../models/project.model";
import { ApiService } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../common/routes";

import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class ProjectService extends ApiService<Project> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quantitativeresearch");
  }

  public GetById(id: number): Observable<Project> {
    return super.get(Routes.api_projects_prefix + id);
  }

  public GetAll(): Observable<Project[]> {
    return super.getList(Routes.api_projects_prefix);
  }

  public Add(element: Project): Observable<Project> {
    return this.post(Routes.api_projects_prefix, element);
  }

  public Update(id: number, element: Project): Observable<any> {
    return this.put(Routes.api_projects_prefix + id, element);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_projects_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Project[]>> {
    return super.getPagedList(
      Routes.api_projects_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_projects_prefix + CommonRoutes.api_count_suffix);
  }
}
