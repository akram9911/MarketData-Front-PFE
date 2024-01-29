import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { PricingDataJobHistory } from "../models/job-history.model";
import { HttpClient, HttpResponse, HttpParams } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../components/common/routes";
import { Observable } from "rxjs";
import { PricingDataJobHistorySearchCriteria } from "../models/pricing-data-job-history-criteria.model";
import { environment } from "src/environments/environment";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class PricingDataJobHistoryService extends ApiService<PricingDataJobHistory> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(jobName: string): Observable<PricingDataJobHistory> {
    return super.get(Routes.api_job_history_prefix + `?jobName=${jobName}`);
  }

  public GetAll(): Observable<PricingDataJobHistory[]> {
    return super.getList(Routes.api_job_history_prefix);
  }

  public GetPagedListByJobName(
    criteria: PricingDataJobHistorySearchCriteria
  ): Observable<PricingDataJobHistory[]> {
    return super.getAnyList<PricingDataJobHistory>(
      `/JobHistories?jobName=${criteria.jobName}&pageNo=${criteria.pageNo}&pageSize=${criteria.pageSize}`
    );
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<PricingDataJobHistory[]>> {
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
    criteria: PricingDataJobHistorySearchCriteria
  ): Observable<PricingDataJobHistory[]> {
    const params = new HttpParams()
      .append("isExceptionOccured", String(criteria.isExceptionOccured))
      .append("pageNo", criteria.pageNo.toString() || "1")
      .append("pageSize", criteria.pageSize.toString() || "999999999");
    return super.getAnyList<PricingDataJobHistory>(
      Routes.api_job_history_prefix,
      params
    );
  }
}
