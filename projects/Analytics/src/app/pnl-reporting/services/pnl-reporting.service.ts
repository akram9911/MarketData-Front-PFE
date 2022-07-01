import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import * as moment from "moment";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import routes from "../../common/routes";
import {
  PnlReportingResultNode,
  PnlReportingSearchCriteria,
} from "../models/pnl-reporting-search-criteria.model";

@Injectable({
  providedIn: "root",
})
export class PnlReportingService extends ApiService<any> {
  searchCriteria: PnlReportingSearchCriteria;
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("reporting");
  }

  public GetDefaultView(): Observable<HttpResponse<PnlReportingResultNode[]>> {
    searchCriteria: PnlReportingSearchCriteria;
    this.searchCriteria = new PnlReportingSearchCriteria();
    this.searchCriteria.OperationDate = moment().format("YYYY-MM-DD");
    return super.SearchPost(
      routes.API_REPORTING_SecuritiesDerivativesPNL_ROUTE,
      this.searchCriteria
    );
  }
  getSearchReportingResult(
    criteria: PnlReportingSearchCriteria
  ): Observable<HttpResponse<PnlReportingResultNode[]>> {
    return super.SearchPost(
      routes.API_REPORTING_SecuritiesDerivativesPNL_ROUTE,
      criteria
    );
  }

  public Download(obj: any, filename: string) {
    return super.download(
      "/Reporting/Download",
      filename,
      obj
    );
  }
}
