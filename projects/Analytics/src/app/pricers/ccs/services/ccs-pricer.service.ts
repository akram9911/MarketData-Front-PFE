import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { CCSPricingCriteria } from "../models/ccs-pricing-criteria.model";
import { CCSPricingResult } from "../models/ccs-pricing-result.model";

@Injectable({
  providedIn: "root",
})
export class CcsPricerService extends ApiService<CCSPricingResult> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("quanthub");
  }

  getCCSPriceEvolution(
    criteria: CCSPricingCriteria
  ): Observable<CCSPricingResult[]> {
    return super.getAnyList(
      `/Pricers/CCS?idKplus=${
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

  getCCSPrice(criteria: CCSPricingCriteria): Observable<CCSPricingResult> {
    return super.get(
      `/Pricers/CCS?idKplus=${
        criteria.KplusId
      }&pricingDate=${this.datePipe.transform(
        criteria.PricingDate,
        this._dateFormat
      )}&calculateSensi=${criteria.calculateSensi}`
    );
  }
}
