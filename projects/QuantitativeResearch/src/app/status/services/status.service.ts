import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { Status } from "../models/status.model";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import { HttpResponse, HttpClient } from "@angular/common/http";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class StatusService extends ApiService<Status> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quantitativeresearch");
  }

  public GetById(id: number): Observable<Status> {
    return super.get(Routes.api_status_prefix + id);
  }

  public GetBy(id: number): Observable<Status[]> {
    return super.search(Routes.api_status_prefix + CommonRoutes.api_search_suffix);
  }

  public GetAll(): Observable<Status[]> {
    return super.getList(Routes.api_status_prefix);
  }

  public GetAllStatus(): Observable<Status[]> {
    return super.getList(
      Routes.api_status_prefix + CommonRoutes.api_AllStatus_suffix
    );
  }

  public Add(element: Status): Observable<Status> {
    return this.post(Routes.api_status_prefix, element);
  }

  public Update(id: number, element: Status): Observable<any> {
    return this.put(Routes.api_status_prefix + id, element);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_status_prefix + id);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<Status[]>> {
    return super.getPagedList(
      Routes.api_status_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }
}
