import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { DealsJobHistory } from "../models/deals-job-history.model";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class DealsJobHistoryService extends ApiService<DealsJobHistory> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    this.api_url = environment.DEALS_ETL_API_URL;
  }

  public GetAll(): Observable<DealsJobHistory[]> {
    return super.getAnyList<DealsJobHistory>(Routes.api_jobs_histories_prefix);
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number,
    idJob: number
  ): Observable<HttpResponse<DealsJobHistory[]>> {
    return super.getPagedList(
      Routes.api_jobs_histories_prefix +
        "?pageNo=" +
        pageNo +
        "&pageSize=" +
        pageSize +
        "&idJob=" +
        idJob
    );
  }
}
