import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { EnvService } from "src/app/core/services/settings/env.service";
import { Currency } from "../../../components/common/enums/currency.enum";
import { FundingCurveAEDAuditService } from "./fundingcurveaudit-aed.service";
import { FundingCurveEURAuditService } from "./fundingcurveaudit-eur.service";
import { FundingCurveGBPAuditService } from "./fundingcurveaudit-gbp.service";
import { FundingCurveJPYAuditService } from "./fundingcurveaudit-jpy.service";
import { FundingCurveMADAuditService } from "./fundingcurveaudit-mad.service";
import { FundingCurveUSDAuditService } from "./fundingcurveaudit-usd.service";

@Injectable({
  providedIn: "root",
})
export class FundingCurveAuditServiceFactory {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe,
  ) {}

  Get(c: Currency) {
    switch (c) {
      case Currency.MAD:
        return new FundingCurveMADAuditService(this.http, this.env);
      case Currency.EUR:
        return new FundingCurveEURAuditService(this.http, this.env);
      case Currency.USD:
        return new FundingCurveUSDAuditService(this.http, this.env);
      case Currency.GBP:
        return new FundingCurveGBPAuditService(this.http, this.env);
      case Currency.JPY:
        return new FundingCurveJPYAuditService(this.http, this.env);
      case Currency.AED:
        return new FundingCurveAEDAuditService(this.http, this.env);

      default:
        return null;
    }
  }
}
