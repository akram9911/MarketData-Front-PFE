import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import { MajorStats } from "../models/major.stats.model";
import * as Routes from "../../common/routes";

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
    return super.getAny<number>(Routes.);
  }
}
