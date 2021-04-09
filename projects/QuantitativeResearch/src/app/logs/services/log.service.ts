import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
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
    return super.SearchPost(
      `/Log/Search?pageNo=${pageNo}&pageSize=${pageSize}`,
      criteria
    );
  }
}
