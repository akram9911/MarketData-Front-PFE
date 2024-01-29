import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { PricingDataJob } from "../models/job.model";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../components/common/routes";
import { environment } from "src/environments/environment";
import { PricingDataManualQuery } from "../models/pricing-data-manual-query.model";
import { PricingDataReScheduleQuery } from "../models/pricing-data-reschedule-query.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class JobService extends ApiService<PricingDataJob> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(jobName: string): Observable<PricingDataJob> {
    return super.get(Routes.api_jobs_prefix + `?jobName=${jobName}`);
  }

  public GetAll(): Observable<PricingDataJob[]> {
    return super.getList(Routes.api_jobs_prefix);
  }

  public RunManually(
    query: PricingDataManualQuery
  ): Observable<PricingDataJob> {
    return super.post(
      Routes.api_jobs_prefix +
        `?jobName=${query.jobName}&executionDateTime=${this.datePipe.transform(
          query.executionDateTime,
          this._dateFormat
        )}&isImmediate=${query.isImmediate}`,
      {}
    );
  }

  public ReSchedule(
    query: PricingDataReScheduleQuery
  ): Observable<PricingDataJob> {
    return super.put(
      Routes.api_jobs_prefix +
        `?jobName=${query.jobName}&executionDateTime=${this.datePipe.transform(
          query.ExecutionDateTime,
          this._dateFormat
        )}&jobPeriod=${query.jobPeriod}&periodValue=${query.periodValue}`,
      {}
    );
  }
}
