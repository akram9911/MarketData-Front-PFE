import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { SwapPricingSearchCriteria } from "../models/swap-pricing-search-criteria.model";
import { SwapPricingResults } from "../models/swap-pricing.model";

@Injectable({
  providedIn: "root",
})
export class SwapPricerService extends ApiService<any> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quanthub");
  }

  getSwapPricing(
    criteria: SwapPricingSearchCriteria
  ): Observable<SwapPricingResults[]> {
    return super.get(
      `/Pricers/swap?idKplus=${
        criteria.IdKplus
      }&pricingDateStart=${this.datePipe.transform(
        criteria.PricingDateStart,
        this._dateFormat
      )}&pricingDateEnd=${this.datePipe.transform(
        criteria.PricingDateEnd,
        this._dateFormat
      )}&calculateSensi=${criteria.calculateSensi}`
    );
  }


  getSwapPricingDetails(
    criteria: SwapPricingSearchCriteria
  ): Observable<SwapPricingResults> {
    return super.get(
      `/Pricers/swap?idKplus=${
        criteria.IdKplus
      }&PricingDate=${this.datePipe.transform(
        criteria.PricingDate,
        this._dateFormat
      )}&calculateSensi=${criteria.calculateSensi}`
    );
  }
}
