import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { EnvService } from "src/app/core/services/settings/env.service";
import { Currency } from "../../components/common/enums/currency.enum";
import { FundingCurveAEDService } from "./fundingcurve-aed.service";
import { FundingCurveEURService } from "./fundingcurve-eur.service";
import { FundingCurveGBPService } from "./fundingcurve-gbp.service";
import { FundingCurveJPYService } from "./fundingcurve-jpy.service";
import { FundingCurveMADService } from "./fundingcurve-mad.service";
import { FundingCurveUSDService } from "./fundingcurve-usd.service";

@Injectable({
  providedIn: "root",
})
export class FundingCurveServiceFactory {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {}

  Get(c: Currency) {
    switch (c) {
      case Currency.MAD:
        return new FundingCurveMADService(this.env, this.http, this.datePipe);
      case Currency.EUR:
        return new FundingCurveEURService(this.env, this.http, this.datePipe);
      case Currency.USD:
        return new FundingCurveUSDService(this.env, this.http, this.datePipe);
      case Currency.GBP:
        return new FundingCurveGBPService(this.env, this.http, this.datePipe);
      case Currency.JPY:
        return new FundingCurveJPYService(this.env, this.http, this.datePipe);
      case Currency.AED:
        return new FundingCurveAEDService(this.env, this.http, this.datePipe);

      default:
        return null;
    }
  }
}
