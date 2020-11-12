import { Injectable } from '@angular/core';
import { Equity } from 'projects/MarketData/src/app/configuration/models/equity/equity.model';
import { EquityConfigurationService } from 'projects/MarketData/src/app/configuration/services/equity/equity-configuration.service';
import { RateService } from 'projects/MarketData/src/app/rates/services/rate.service';

@Injectable({
  providedIn: 'root'
})
export class StockKpiService {

  constructor(private rateService: RateService,
    private equityService: EquityConfigurationService) { }


    getRics() {
      this.equityService.GetAll().subscribe(
        (res) => {
        },
        (err) => {}
      );
    }




}
