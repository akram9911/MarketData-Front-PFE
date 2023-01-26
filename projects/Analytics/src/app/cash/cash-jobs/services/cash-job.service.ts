import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { CashJob } from "../models/cash-job.model";
import * as Routes from "../../../common/routes";
import { PricingDataManualQuery } from "src/app/business-modules/pricing-data/components/job-monitor/services/models/pricing-data-manual-query.model";
import { PricingDataReScheduleQuery } from "src/app/business-modules/pricing-data/components/job-monitor/services/models/pricing-data-reschedule-query.model";

@Injectable({
  providedIn: "root",
})
export class CashJobService extends ApiService<CashJob> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("reporting");
  }

  GetJobs(): Observable<CashJob[]> {
    return this.getAnyList(`/Jobs`);
  }

  GetById(jobName): Observable<CashJob> {
    return this.get(`/Jobs?jobName=${jobName}`);
  }

  public RunManually(query: PricingDataManualQuery): Observable<CashJob> {
    return super.post(
      Routes.JOB_ROUTE +
        `?jobName=${query.jobName}&executionDateTime=${this.datePipe.transform(
          query.executionDateTime,
          this._dateFormat
        )}&isImmediate=${query.isImmediate}`,
      {}
    );
  }

  public ReSchedule(query: PricingDataReScheduleQuery): Observable<CashJob> {
    return super.put(
      Routes.JOB_ROUTE +
        `?jobName=${query.jobName}&executionDateTime=${this.datePipe.transform(
          query.ExecutionDateTime,
          this._dateFormat
        )}&jobPeriod=${query.jobPeriod}&periodValue=${query.periodValue}`,
      {}
    );
  }
}
