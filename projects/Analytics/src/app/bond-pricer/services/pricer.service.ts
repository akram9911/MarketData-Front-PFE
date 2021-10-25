import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import { BondPricingSearchCriteria } from "../../pricers/bond/models/bond-pricer-criteria.model";
import { BondPricing } from "../models/bond-pricing.model";
import { EnvService } from "src/app/core/services/settings/env.service";
@Injectable({
  providedIn: "root",
})
export class PricerService extends ApiService<any> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quanthub");
  }

  getBondPricingCurveType(
    criteria: BondPricingSearchCriteria
  ): Observable<BondPricing> {
    return super.get(
      `/Pricers/Bond?bondIsin=${criteria.isin}&pricingDate=${criteria.pricingDate}&curveType=${criteria.curveType}`
    );
  }

  getBondPricingYield(
    criteria: BondPricingSearchCriteria
  ): Observable<BondPricing> {
    return super.get(
      `/Pricers/Bond?bondIsin=${criteria.isin}&pricingDate=${criteria.pricingDate}&yieldToMaturity=${criteria.yieldToMaturity}`
    );
  }

  getBondPriceEvolution(
    criteria: BondPricingSearchCriteria
  ): Observable<number> {
    return super.get(
      `/Pricers/Bond?bondIsin=${criteria.isin}&pricingDateStart=${criteria.pricingDateStart}&pricingDateEnd=${criteria.pricingDateEnd}&curveType=${criteria.curveType}`
    );
  }
}
