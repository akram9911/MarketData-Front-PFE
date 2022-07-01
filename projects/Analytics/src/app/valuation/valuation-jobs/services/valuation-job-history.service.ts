import { DatePipe } from "@angular/common";
import { HttpClient, HttpParams, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { ValuationJobHistory } from "../models/valuation-job.model";
import * as Routes from "../../../common/routes";

@Injectable({
  providedIn: "root",
})
export class ValuationJobHistoryService extends ApiService<ValuationJobHistory> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("reporting");
  }

  public GetById(jobName: string): Observable<ValuationJobHistory> {
    return super.get(Routes.JOB_HISTORY_ROUTE + `?jobName=${jobName}`);
  }

  public GetAll(): Observable<ValuationJobHistory[]> {
    return super.getList(Routes.JOB_HISTORY_ROUTE);
  }

  public GetPagedListByJobName(
    criteria: any
  ): Observable<ValuationJobHistory[]> {
    return super.getAnyList<ValuationJobHistory>(
      `/JobHistories?jobName=${criteria.jobName}&pageNo=${criteria.pageNo}&pageSize=${criteria.pageSize}`
    );
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<ValuationJobHistory[]>> {
    return super.getPagedList(
      Routes.JOB_HISTORY_ROUTE + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(Routes.JOB_HISTORY_ROUTE + "Count");
  }

  public Search(criteria: any): Observable<ValuationJobHistory[]> {
    const params = new HttpParams()
      .append("isExceptionOccured", String(criteria.isExceptionOccured))
      .append("pageNo", criteria.pageNo.toString() || "1")
      .append("pageSize", criteria.pageSize.toString() || "999999999");
    return super.getAnyList<ValuationJobHistory>(
      Routes.JOB_HISTORY_ROUTE,
      params
    );
  }
}
