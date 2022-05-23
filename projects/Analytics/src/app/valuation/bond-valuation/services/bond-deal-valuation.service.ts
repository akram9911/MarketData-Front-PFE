import { DatePipe } from "@angular/common";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { BondDealValuation, BondValuation } from "../models/bond-valuation.model";

@Injectable({
  providedIn: "root",
})
export class BondDealValuationService extends ApiService<BondDealValuation> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("platform-reporting");
  }

  public GetByBondValuationId(id: number): Observable<BondDealValuation> {
    return super.get("/BondDealValuations/" + id );
  }


}
