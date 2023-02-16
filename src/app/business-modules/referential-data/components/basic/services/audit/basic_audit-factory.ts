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
  DepositaireAuditService,
  InterestTypeAuditService,
  LegalStatusAuditService,
  MarketTypeAuditService,
  MaturityCodeAuditService,
  PriceQuotationModeAuditService,
  QuantityTypeAuditService,
  QuotationTypeAuditService,
  RateTypeAuditService,
  ReferenceRateTypeAuditService,
  RiskCategoryAuditService,
  RoundingMethodAuditService,
  SocieteGestionAuditService,
  ValidationStatusAuditService,
  YieldFormulaAuditService,
  DateRollingConventionAuditService,
  QuotationNatureAuditService,
  RiskSecteurAuditService,
  SecteurGestionAuditService,
  SecuritySectorAuditService,
  RateNatureAuditService,
} from "./basic-audit.service";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class BasicAuditServiceFactory {
  constructor(
    protected http: HttpClient,
    protected datePipe: DatePipe,
    protected env: EnvService
  ) {}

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
      case BasicTypes.Depositaire:
        return new DepositaireAuditService(this.http, this.env);
      case BasicTypes.InterestType:
        return new InterestTypeAuditService(this.http, this.env);
      case BasicTypes.LegalStatus:
        return new LegalStatusAuditService(this.http, this.env);
      case BasicTypes.MarketType:
        return new MarketTypeAuditService(this.http, this.env);
      case BasicTypes.MaturityCode:
        return new MaturityCodeAuditService(this.http, this.env);
      case BasicTypes.PriceQuotationMode:
        return new PriceQuotationModeAuditService(this.http, this.env);
      case BasicTypes.QuotationType:
        return new QuotationTypeAuditService(this.http, this.env);
      case BasicTypes.RateType:
        return new RateTypeAuditService(this.http, this.env);
      case BasicTypes.ReferenceRateType:
        return new ReferenceRateTypeAuditService(this.http, this.env);
      case BasicTypes.RoundingMethod:
        return new RoundingMethodAuditService(this.http, this.env);
      case BasicTypes.RiskCategory:
        return new RiskCategoryAuditService(this.http, this.env);
      case BasicTypes.YieldFormula:
        return new YieldFormulaAuditService(this.http, this.env);
      case BasicTypes.QuantityType:
        return new QuantityTypeAuditService(this.http, this.env);
      case BasicTypes.ValidationStatus:
        return new ValidationStatusAuditService(this.http, this.env);
      case BasicTypes.SocieteGestion:
        return new SocieteGestionAuditService(this.http, this.env);
      case BasicTypes.SecuritySector:
        return new SecuritySectorAuditService(this.http, this.env);
      case BasicTypes.RateNature:
        return new RateNatureAuditService(this.http, this.env);
      case BasicTypes.DateRollingConvention:
        return new DateRollingConventionAuditService(this.http, this.env);
      case BasicTypes.SecteurGestion:
        return new SecteurGestionAuditService(this.http, this.env);
      case BasicTypes.QuotationNature:
        return new QuotationNatureAuditService(this.http, this.env);
      case BasicTypes.RiskSecteur:
        return new RiskSecteurAuditService(this.http, this.env);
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

      //New Fields
      case BasicTypes.Depositaire:
        return "DepositaireAuditID";
      case BasicTypes.InterestType:
        return "InterestTypeAuditID";
      case BasicTypes.LegalStatus:
        return "LegalStatusAuditID";
      case BasicTypes.MarketType:
        return "MarketTypeAuditID";
      case BasicTypes.MaturityCode:
        return "MaturityCodeAuditID";
      case BasicTypes.PriceQuotationMode:
        return "PriceQuotationModeAuditID";
      case BasicTypes.QuotationType:
        return "QuotationTypeAuditID";
      case BasicTypes.RateType:
        return "RateTypeAuditID";
      case BasicTypes.ReferenceRateType:
        return "ReferenceRateTypeAuditID";
      case BasicTypes.RoundingMethod:
        return "RoundingMethodAuditID";
      case BasicTypes.RiskCategory:
        return "RiskCategoryAuditID";
      case BasicTypes.YieldFormula:
        return "YieldFormulaAuditID";
      case BasicTypes.QuantityType:
        return "QuantityTypeAuditID";
      case BasicTypes.ValidationStatus:
        return "ValidationStatusAuditID";
      case BasicTypes.SocieteGestion:
        return "SocieteGestionAuditID";
      case BasicTypes.SecuritySector:
        return "SecuritySectorAuditID";
      case BasicTypes.RateNature:
        return "RateNatureAuditID";
      case BasicTypes.DateRollingConvention:
        return "DateRollingConventionAuditID";
      case BasicTypes.SecteurGestion:
        return "SecteurGestionAuditID";
      case BasicTypes.QuotationNature:
        return "QuotationNatureAuditID";
      case BasicTypes.RiskSecteur:
        return "RiskSecteurAuditID";
      default:
        return null;
    }
  }
}
