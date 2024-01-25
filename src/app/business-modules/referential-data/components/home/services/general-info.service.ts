import { Injectable } from "@angular/core";
import { ApiService, CACHED_ROUTE } from "src/app/core/services/api.service";
import { HttpClient, HttpContext, HttpParams } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import { MajorStats } from "../models/major.stats.model";
import * as Routes from "../../../common/routes";
import { Contributor } from "../models/contributor.model";
import { ContributorDto } from "../models/contributor-dto.model";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class GeneralInfoService extends ApiService<any> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("referential");
  }

  GetMajorStats(): Observable<MajorStats> {
    return super.getCommon<MajorStats>(
      Routes.api_gi_major_stats_prefix,
      null,
      new HttpContext().set(CACHED_ROUTE, true)
    );
  }

  GetApiStatus(): Observable<any> {
    return super.getAny<number>(Routes.api_gi_api_status_prefix);
  }

  GetDBStatus(): Observable<any> {
    return super.getAny<number>(Routes.api_gi_db_status_prefix);
  }

  GetAllContributors(): Observable<Contributor[]> {
    return super.getAnyList(Routes.api_gi_all_contributors_prefix);
  }

  GetTopContributors(model: ContributorDto): Observable<Contributor[]> {
    const params = new HttpParams()
      .append("startDate", String(model.startDate))
      .append("endDate", String(model.endDate))
      .append("exDateYearEnd", String(model.NumberOfOutputUsers))
      .append("Instrument", JSON.stringify(model.Instrument))
      .append("Operation", JSON.stringify(model.Operation));

    return super.getAnyList(Routes.api_gi_top_contributors_prefix, params);
  }
}
