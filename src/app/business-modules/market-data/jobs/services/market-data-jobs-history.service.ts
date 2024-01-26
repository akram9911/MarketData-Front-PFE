import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient, HttpResponse, HttpParams } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../components/helpers/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { MarketDataJobHistorySearchCriteria } from "../models/market-data-job-history-criteria.model";
import { MarketDataJobHistory } from "../models/market-data-job-history.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class MarketDataJobsHistoryService extends ApiService<MarketDataJobHistory> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("marketdata");
  }

  public GetById(jobName: string): Observable<MarketDataJobHistory> {
    return super.get(Routes.api_job_history_prefix + `?jobName=${jobName}`);
  }

  public GetAll(): Observable<MarketDataJobHistory[]> {
    return super.getList(Routes.api_job_history_prefix);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<MarketDataJobHistory[]>> {
    return super.getPagedList(
      Routes.api_job_history_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(
      Routes.api_job_history_prefix + CommonRoutes.api_count_suffix
    );
  }

  public Search(
    criteria: MarketDataJobHistorySearchCriteria
  ): Observable<MarketDataJobHistory[]> {
    const params = new HttpParams()
      .append("jobName", criteria.jobName || "")
      .append("isExceptionOccured", String(criteria.isExceptionOccured))
      .append("extractionTemplate", String(criteria.extractionTemplate) || "")
      .append("isSingleRecurrence", String(criteria.isSingleRecurrence))
      .append("IsCancelledTimeOut", String(criteria.IsCancelledTimeOut))
      .append("createdOnStart", this.formatDate(criteria.createdOnStart))
      .append("createdOnEnd", this.formatDate(criteria.createdOnEnd))
      .append("pageNo", criteria.pageNo.toString() || "1")
      .append("pageSize", criteria.pageSize.toString() || "999999999");
    return super.getAnyList<MarketDataJobHistory>(
      Routes.api_job_history_prefix,
      params
    );
  }
}
