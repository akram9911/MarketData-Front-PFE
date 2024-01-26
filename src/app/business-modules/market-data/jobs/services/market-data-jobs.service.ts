import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { MarketDataJob } from "../models/market-data-job.model";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../components/helpers/routes";
import { MarketDataManualQuery } from "../models/market-data-manual-query.model";
import { MarketDataReScheduleQuery } from "../models/market-data-reschedule-query.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class MarketDataJobsService extends ApiService<MarketDataJob> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("marketdata");
  }

  public GetById(jobName: string): Observable<MarketDataJob> {
    return super.get(Routes.api_jobs_prefix + `?jobName=${jobName}`);
  }

  public GetAll(): Observable<MarketDataJob[]> {
    return super.getList(Routes.api_jobs_prefix);
  }

  public RunManually(query: MarketDataManualQuery): Observable<MarketDataJob> {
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
    query: MarketDataReScheduleQuery
  ): Observable<MarketDataJob> {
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
