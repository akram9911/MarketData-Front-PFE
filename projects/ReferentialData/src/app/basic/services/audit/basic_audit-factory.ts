import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { BasicTypes } from "../basic-factory";
import {
  CalendarAuditService,
  DateRollingAuditService,
  DayCountAuditService,
  DayTypeAuditService,
  FrequencyAuditService,
  BondSubClassAuditService,
  FormAuditService,
  CountryAuditService,
  CurrencyAuditService,
  SectorAuditService,
  SeniorityAuditService,
  IndexationAuditService,
  ModeAuditService,
  AmortizationModeAuditService,
  EquityClassesAuditService,
  EquityTypesAuditService,
  CorpActionTypesAuditService,
  SwiftCodesAuditService,
  OptionStyleAuditService,
  SettlementAuditService,
  QuotationModeAuditService,
  AssetClassAuditService,
  StockExchangeAuditService,
} from "./basic-audit.service";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class BasicAuditServiceFactory {
  constructor(protected http: HttpClient, protected datePipe: DatePipe , protected env : EnvService) {}

  Get(t: BasicTypes) {
    switch (t) {
      case BasicTypes.Calendar:
        return new CalendarAuditService(this.http, this.env);
      case BasicTypes.DateRolling:
        return new DateRollingAuditService(this.http, this.env);
      case BasicTypes.DayCount:
        return new DayCountAuditService(this.http, this.env);
      case BasicTypes.DayType:
        return new DayTypeAuditService(this.http, this.env);
      case BasicTypes.Frequency:
        return new FrequencyAuditService(this.http, this.env);
      case BasicTypes.AssetClasses:
        return new AssetClassAuditService(this.http, this.env);
      case BasicTypes.BondSubClass:
        return new BondSubClassAuditService(this.http, this.env);
      case BasicTypes.Forms:
        return new FormAuditService(this.http, this.env);
      case BasicTypes.EquityClasses:
        return new EquityClassesAuditService(this.http, this.env);
      case BasicTypes.EquityTypes:
        return new EquityTypesAuditService(this.http, this.env);
      case BasicTypes.Countries:
        return new CountryAuditService(this.http, this.env);
      case BasicTypes.Currencies:
        return new CurrencyAuditService(this.http, this.env);
      case BasicTypes.Sectors:
        return new SectorAuditService(this.http, this.env);
      case BasicTypes.Seniorities:
        return new SeniorityAuditService(this.http, this.env);
      case BasicTypes.Indexations:
        return new IndexationAuditService(this.http, this.env);
      case BasicTypes.Modes:
        return new ModeAuditService(this.http, this.env);
      case BasicTypes.AmortizationModes:
        return new AmortizationModeAuditService(this.http, this.env);
      case BasicTypes.CorpActionTypes:
        return new CorpActionTypesAuditService(this.http, this.env);
      case BasicTypes.SwiftCodes:
        return new SwiftCodesAuditService(this.http, this.env);
      case BasicTypes.OptionStyles:
        return new OptionStyleAuditService(this.http, this.env);
      case BasicTypes.Settlements:
        return new SettlementAuditService(this.http, this.env);
      case BasicTypes.QuotationModes:
        return new QuotationModeAuditService(this.http, this.env);
      case BasicTypes.StockExchange:
        return new StockExchangeAuditService(this.http, this.env);
      default:
        return null;
    }
  }

  GetAuditID(t: BasicTypes) {
    switch (t) {
      case BasicTypes.Calendar:
        return "CalendarAuditID";
      case BasicTypes.DateRolling:
        return "DateRollingAuditID";
      case BasicTypes.DayCount:
        return "DayCountAuditID";
      case BasicTypes.DayType:
        return "DayTypeAuditID";
      case BasicTypes.Frequency:
        return "FrequencyAuditID";
      case BasicTypes.AssetClasses:
        return "AssetClassAuditID";
      case BasicTypes.BondSubClass:
        return "BondSubClassAuditID";
      case BasicTypes.Forms:
        return "FormAuditID";
      case BasicTypes.EquityClasses:
        return "EquityClassAuditID";
      case BasicTypes.EquityTypes:
        return "EquityTypeAuditID";
      case BasicTypes.Countries:
        return "CountryAuditID";
      case BasicTypes.Currencies:
        return "CurrencyAuditID";
      case BasicTypes.Sectors:
        return "SectorAuditID";
      case BasicTypes.Seniorities:
        return "SeniorityAuditID";
      case BasicTypes.Indexations:
        return "IndexationAuditID";
      case BasicTypes.Modes:
        return "ModeAuditID";
      case BasicTypes.AmortizationModes:
        return "AmortizationModeAuditID";
      case BasicTypes.CorpActionTypes:
        return "CorpActionTypeAuditID";
      case BasicTypes.SwiftCodes:
        return "SwiftCodeAuditID";
      case BasicTypes.OptionStyles:
        return "OptionStyleAuditID";
      case BasicTypes.Settlements:
        return "SettlementAuditID";
      case BasicTypes.QuotationModes:
        return "QuotationModeAuditID";
      case BasicTypes.StockExchange:
        return "StockExchangeAuditID";
      default:
        return null;
    }
  }
}
