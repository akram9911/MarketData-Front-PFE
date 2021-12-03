import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { BondPricingSearchCriteria } from "../models/bond-pricer-criteria.model";
import { BondPricingResult } from "../models/bond-pricing-result.model";

@Injectable({
  providedIn: "root",
})
export class BondPricerService extends ApiService<any> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quanthub");
  }

  getBondPriceEvolution(
    criteria: BondPricingSearchCriteria
  ): Observable<BondPricingResult[]> {
    return super.getAnyList(
      `/Pricers/Bond?bondIsin=${
        criteria.isin
      }&pricingDateStart=${this.datePipe.transform(
        criteria.pricingDateStart,
        this._dateFormat
      )}&pricingDateEnd=${this.datePipe.transform(
        criteria.pricingDateEnd,
        this._dateFormat
      )}&curveType=${criteria.curveType}&calculateSensi=${
        criteria.calculateSensi
      }`
    );
  }

  getBondPrice(
    criteria: BondPricingSearchCriteria
  ): Observable<BondPricingResult> {
    return super.get(
      `/Pricers/Bond?bondIsin=${
        criteria.isin
      }&pricingDate=${this.datePipe.transform(
        criteria.pricingDate,
        this._dateFormat
      )}&curveType=${criteria.curveType}&calculateSensi=${
        criteria.calculateSensi
      }`
    );
  }

  getBondPriceYTM(
    criteria: BondPricingSearchCriteria
  ): Observable<BondPricingResult> {
    return super.get(
      `/Pricers/Bond?bondIsin=${
        criteria.isin
      }&pricingDate=${this.datePipe.transform(
        criteria.pricingDate,
        this._dateFormat
      )}&yieldToMaturity=${criteria.yieldToMaturity}`
    );
  }
}
