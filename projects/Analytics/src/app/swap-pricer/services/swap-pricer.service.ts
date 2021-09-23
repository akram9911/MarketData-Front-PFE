import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from 'src/app/core/services/api.service';
import { EnvService } from 'src/app/core/services/settings/env.service';
import { SwapPricingSearchCriteria } from '../models/swap-pricing-search-criteria.model';
import { SwapPricing } from '../models/swap-pricing.model';

@Injectable({
  providedIn: 'root'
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

  getSwapPricingCurveType(
    criteria: SwapPricingSearchCriteria
  ): Observable<SwapPricing> {
    return super.get(
      `/Pricers/swap`
    );
  }
}
