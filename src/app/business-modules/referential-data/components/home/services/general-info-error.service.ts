import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient, HttpResponse, HttpParams } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { GeneralInfoError } from "../models/general-info-error.model";
import { Observable } from "rxjs";
import * as Routes from "../../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { GenerlaInfoErrorSearchCriteria } from "../models/search/general-error-search-criteria.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class GeneralInfoErrorService extends ApiService<GeneralInfoError> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("referential");
  }

  GetAll(): Observable<GeneralInfoError[]> {
    return super.getAnyList<GeneralInfoError>(Routes.api_gie_prefix);
  }

  public GetById(id: number): Observable<GeneralInfoError> {
    return super.get(Routes.api_gie_prefix + id + "/2");
  }

  public GetPagedList(
    pageNo: number,
    pageSize: number
  ): Observable<HttpResponse<GeneralInfoError[]>> {
    return super.getPagedList(
      Routes.api_gie_prefix + "?pageNo=" + pageNo + "&pageSize=" + pageSize
    );
  }

  public Count(): Observable<number> {
    return super.count(Routes.api_gie_prefix + CommonRoutes.api_count_suffix);
  }

  public Search(
    model: GenerlaInfoErrorSearchCriteria
  ): Observable<GeneralInfoError[]> {
    const params = new HttpParams()
      .append("startDate", this.formatDate(model.startDate))
      .append("endDate", this.formatDate(model.endDate))
      .append("errorTypes", String(model.errorTypes));
    return super.getAnyList(
      Routes.api_gie_prefix + CommonRoutes.api_search_suffix,
      params
    );
  }
}
