import { DatePipe } from "@angular/common";
import { HttpClient, HttpParams, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { CurveConfigJobHistory } from "../models/curve-config-job-history.model";
import * as CommonRoutes from "src/app/core/common/routes";
import { Observable } from "rxjs";
import * as Routes from "../../../common/routes";
import { CurveConfigJobHistoryCriteria } from "../models/search/curve-config-job-history-criteria.model";
@Injectable({
  providedIn: "root",
})
export class CurveConfigJobHistoryService extends ApiService<CurveConfigJobHistory> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("deals");
  }

  public GetById(jobName: string): Observable<CurveConfigJobHistory> {
    return super.get(Routes.JOB_HISTORY_ROUTE + `?jobName=${jobName}`);
  }

  public GetAll(): Observable<CurveConfigJobHistory[]> {
    return super.getList(Routes.JOB_HISTORY_ROUTE);
  }

  public GetPagedListByJobName(
    criteria: CurveConfigJobHistoryCriteria
  ): Observable<HttpResponse<CurveConfigJobHistory[]>> {
    return super.getPagedList(
      `/JobHistories?jobName=${criteria.jobName}&pageNo=${criteria.pageNo}&pageSize=${criteria.pageSize}`
    );
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<CurveConfigJobHistory[]>> {
    return super.getPagedList(
      Routes.JOB_HISTORY_ROUTE + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.JOB_HISTORY_ROUTE + CommonRoutes.api_count_suffix
    );
  }

  public Search(
    criteria: CurveConfigJobHistoryCriteria
  ): Observable<CurveConfigJobHistory[]> {
    const params = new HttpParams()
      .append("isExceptionOccured", String(criteria.isExceptionOccured))
      .append("pageNo", criteria.pageNo.toString() || "1")
      .append("pageSize", criteria.pageSize.toString() || "999999999");
    return super.getAnyList<CurveConfigJobHistory>(
      Routes.JOB_HISTORY_ROUTE,
      params
    );
  }
  public Status() : Observable<CurveConfigJobHistory[]> {
    return this.getAnyList<CurveConfigJobHistory>(Routes.JOB_HISTORY_ROUTE +'/Status')
  }
}
