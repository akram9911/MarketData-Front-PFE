import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import { MajorStats } from "../models/major.stats.model";
import * as Routes from "../../common/routes";
import { Contributor } from '../models/contributor.model';

@Injectable({
  providedIn: "root",
})
export class GeneralInfoService extends ApiService<any> {
  constructor(protected http: HttpClient, protected datePipe: DatePipe) {
    super(http, datePipe);
    this.api_url = environment.REFERENTIAL_API_URL;
  }

  GetMajorStats(): Observable<MajorStats> {
    return super.getAny<MajorStats>(Routes.api_gi_major_stats_prefix);
  }

  GetApiStatus(): Observable<any> {
    return super.getAny<number>(Routes.api_gi_api_status_prefix);
  }

  GetDBStatus(): Observable<any> {
    return super.getAny<number>(Routes.api_gi_db_status_prefix);
  }

  GetAllContributors() : Observable<Contributor[]>{
    return super.getAnyList(Routes.api_gi_all_contributors_prefix);
  }
}
