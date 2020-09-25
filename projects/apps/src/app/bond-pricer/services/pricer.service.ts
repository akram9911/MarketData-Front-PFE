import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { environment } from "src/environments/environment";
import { BondPricingSearchCriteria } from "../models/bond-pricer-criteria.model";
import { BondPricing } from "../models/bond-pricing.model";

@Injectable({
  providedIn: "root",
})
export class PricerService extends ApiService<any> {
  constructor(protected http: HttpClient, protected datePipe: DatePipe) {
    super(http, datePipe);
    this.api_url = environment.QUANTHUB_API_URL;
  }

  getBondPricingCurveType(
    criteria: BondPricingSearchCriteria
  ): Observable<BondPricing> {
    return super.get(
      `Pricers/Bond?bondIsin=${criteria.isin}&pricingDate=${criteria.pricingDate}&curveType=${criteria.curveType}`
    );
  }

  getBondPricingYield(criteria: BondPricingSearchCriteria): Observable<number> {
    return super.get(
      `Pricers/Bond?bondIsin=${criteria.isin}&pricingDate=${criteria.pricingDate}&yieldToMaturity=${criteria.yieldToMaturity}`
    );
  }

  getBondPriceEvolution(
    criteria: BondPricingSearchCriteria
  ): Observable<number> {
    return super.get(
      `Pricers/Bond?bondIsin=${criteria.isin}&pricingDateStart=${criteria.pricingDateStart}&pricingDateEndt=${criteria.pricingDateEnd}&curveType=${criteria.curveType}`
    );
  }
}

const PRICES: BondPricing[] = [
  {
    Price: 2.5,
    Sensibilities: {
      ON: 1.25,
      "13W": 1.25,
      "26W": 1.25,
      "52W": 1.25,
      "2Y": 1.25,
      "5Y": 1.25,
      "10Y": 1.25,
      "15Y": 1.25,
      "20Y": 1.25,
      "30Y": 1.25,
    },
    Time: 0.985,
  },
  {
    Price: 7.0965,
    Sensibilities: {
      ON: 1.25,
      "13W": 1.25,
      "26W": 1.25,
      "52W": 1.25,
      "2Y": 1.25,
      "5Y": 1.25,
      "10Y": 1.25,
      "15Y": 1.25,
      "20Y": 1.25,
      "30Y": 1.25,
    },
    Time: 2.0568,
  },
  {
    Price: 13,
    Sensibilities: {
      ON: 1.25,
      "13W": 1.25,
      "26W": 1.25,
      "52W": 1.25,
      "2Y": 1.25,
      "5Y": 1.25,
      "10Y": 1.25,
      "15Y": 1.25,
      "20Y": 1.25,
      "30Y": 1.25,
    },
    Time: 3.287,
  },
  {
    Price: 5.0214,
    Sensibilities: {
      ON: 1.25,
      "13W": 1.25,
      "26W": 1.25,
      "52W": 1.25,
      "2Y": 1.25,
      "5Y": 1.25,
      "10Y": 1.25,
      "15Y": 1.25,
      "20Y": 1.25,
      "30Y": 1.25,
    },
    Time: 5.58,
  },
];
