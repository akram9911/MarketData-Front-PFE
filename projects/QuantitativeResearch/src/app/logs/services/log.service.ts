import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { LogEntrySearchCriteria } from "../models/log-entry-search-criteria.model";
import { LogEntry } from "../models/log-entry.model";

@Injectable({
  providedIn: "root",
})
export class LogService extends ApiService<LogEntry> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quantitativeresearch");
  }

  Search(
    criteria: LogEntrySearchCriteria,
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<LogEntry[]>> {
    const data = { ...criteria };
    data.StartDate = this.datePipe.transform(
      criteria.StartDate,
      this._shortDateFormat
    );
    data.EndDate = this.datePipe.transform(
      criteria.EndDate,
      this._shortDateFormat
    );
    return super.SearchPost(
      `/Log/Search?pageNo=${pageNo}&pageSize=${pageSize}`,
      data
    );
  }
}
