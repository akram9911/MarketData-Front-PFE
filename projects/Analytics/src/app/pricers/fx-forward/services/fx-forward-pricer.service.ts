import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { FxForwardPricingCriteria } from "../models/fxforward-pricing-criteria.model";
import { FxForwardPricingResult } from "../models/fxforward-pricing-result.model";

@Injectable({
  providedIn: "root",
})
export class FxForwardPricerService extends ApiService<FxForwardPricingResult> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quanthub");
  }

  getFxForwardPriceEvolution(
    criteria: FxForwardPricingCriteria
  ): Observable<FxForwardPricingResult[]> {
    return super.getAnyList(
      `/Pricers/FxForward?idKplus=${
        criteria.KplusId
      }&pricingDateStart=${this.datePipe.transform(
        criteria.PricingDateStart,
        this._dateFormat
      )}&pricingDateEnd=${this.datePipe.transform(
        criteria.PricingDateEnd,
        this._dateFormat
      )}`
    );
  }

  getFxForwardPrice(
    criteria: FxForwardPricingCriteria
  ): Observable<FxForwardPricingResult> {
    return super.get(
      `/Pricers/FxForward?idKplus=${
        criteria.KplusId
      }&pricingDate=${this.datePipe.transform(
        criteria.PricingDate,
        this._dateFormat
      )}&calculateSensi=${criteria.calculateSensi}`
    );
  }
}
