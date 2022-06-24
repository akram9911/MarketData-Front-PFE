import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class DealService extends ApiService<any> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("deals");
  }

  Search(criteria, pageNo = 1, pageSize = 25): Observable<any> {
    return this.post(
      `/Deals/SearchCriteria?pageNo=${pageNo}&pageSize=${pageSize}`,
      criteria
    );
  }

  GetPaginateList(criteria): Observable<any> {
    return this.post("/Deals/DealPaginations", criteria);
  }

  GetById(id, instrument): Observable<any> {
    return this.get(`/Deals/${id}/${instrument}`);
  }

  AutoCompleteISIN(isin: string): Observable<string[]> {
    return this.get(`/Deals/AutoComplete?isin=${isin}`);
  }

  Download(criteria, filename) {
    return this.download("/Deals/download", filename, criteria);
  }
}

export enum DealHubType {
  Bond = 1,
  Equity,
  Swap,
  FXForward,
  FXSpot,
  Repo,
  Iam,
}
