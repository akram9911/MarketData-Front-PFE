import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { CurveConfigJob } from "../models/curve-config-job.model";
import * as Routes from "../../../common/routes";
import { PricingDataManualQuery } from "src/app/business-modules/pricing-data/components/job-monitor/services/models/pricing-data-manual-query.model";
import { PricingDataReScheduleQuery } from "src/app/business-modules/pricing-data/components/job-monitor/services/models/pricing-data-reschedule-query.model";

@Injectable({
  providedIn: "root",
})
export class CurveConfigJobService extends ApiService<CurveConfigJob> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("deals");
  }

  GetJobs(): Observable<CurveConfigJob[]> {
    return this.getAnyList(`/Jobs`);
  }

  GetById(jobName): Observable<CurveConfigJob> {
    return this.get(`/Jobs?jobName=${jobName}`);
  }

   public RunManually(query: PricingDataManualQuery): Observable<CurveConfigJob> {
    return super.post(
      Routes.JOB_ROUTE +
        `?jobName=${query.jobName}&executionDateTime=${this.datePipe.transform(
          query.executionDateTime,
          this._dateFormat
        )}&isImmediate=${query.isImmediate}`,
      {}
    );
  }

  public ReSchedule(query: PricingDataReScheduleQuery): Observable<CurveConfigJob> {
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
