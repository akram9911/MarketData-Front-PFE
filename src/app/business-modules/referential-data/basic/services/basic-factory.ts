import {
  CalendarService,
  DateRollingService,
  DayCountService,
  DayTypeService,
  FrequencyService,
  AssetClassesService,
  BondSubClassService,
  FormsService,
  EquityClassesService,
  EquityTypesService,
  CountriesService,
  CurrenciesService,
  SectorsService,
  SenioritiesService,
  IndexationsService,
  ModesService,
  AmortizationModesService,
  CorpActionTypesService,
  SwiftCodesService,
  OptionStylesService,
  SettlementsService,
  QuotationModesService,
  StockExchangeService,
  DepositaireService,
  MarketTypeService,
  MaturityCodeService,
  QuantityTypeService,
  QuotationTypeService,
  RateTypeService,
  RiskCategoryService,
  RoundingMethodService,
  YieldFormulaService,
  ValidationStatusService,
  SocieteGestionService,
  SecuritySectorService,
  RateNatureService,
  DateRollingConventionService,
  SecteurGestionService,
  QuotationNatureService,
  RiskSecteurService,
  CityService,
  OpcvmFundTypeService,
  BasicService,
  DividendPolicyService,
  JourVLService,
  DepositaireCentralService,
  CategorieFiscaleService,
  ModeReglementService,
  StatutLegalService
} from "./basic.service";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Injectable } from "@angular/core";
import { EnvService } from "src/app/core/services/settings/env.service";
import { OpcvmFundType } from "../../common/models/common-models.model";

export enum BasicTypes {
  Calendar,
  Frequency,
  DateRolling,
  DayCount,
  DayType,

  AssetClasses,
  BondSubClass,
  Forms,
  EquityClasses,
  EquityTypes,
  Countries,
  Currencies,
  Sectors,
  Seniorities,
  Indexations,
  Modes,
  AmortizationModes,
  CorpActionTypes,
  SwiftCodes,
  OptionStyles,
  Settlements,
  QuotationModes,
  StockExchange,

  Depositaire,
  MarketType,
  MaturityCode,
  QuotationType,
  RateType,
  RoundingMethod,
  RiskCategory,
  YieldFormula,
  QuantityType,

  ValidationStatus,
  SocieteGestion,

  SecuritySector,
  RateNature,
  DateRollingConvention,
  SecteurGestion,
  QuotationNature,
  RiskSecteur,

  City,
  OpcvmFundType,
  DividendPolicy,
  JourVL,

  DepositaireCentral,
  CategorieFiscale,
  ModeReglement,
  StatutLegal
}

export const BasicTypesMap = new Map<number, string>([
  [BasicTypes.Calendar, "Calendar"],
  [BasicTypes.Frequency, "Frequency"],
  [BasicTypes.DateRolling, "DateRolling"],
  [BasicTypes.DayCount, "DayCount"],
  [BasicTypes.DayType, "DayType"],
  [BasicTypes.AssetClasses, "AssetClass"],
  [BasicTypes.BondSubClass, "BondSubClass"],
  [BasicTypes.Forms, "Form"],
  [BasicTypes.EquityClasses, "EquityClass"],
  [BasicTypes.EquityTypes, "EquityType"],
  [BasicTypes.Countries, "Country"],
  [BasicTypes.Currencies, "Currency"],
  [BasicTypes.Sectors, "Sector"],
  [BasicTypes.Seniorities, "Seniority"],
  [BasicTypes.Indexations, "Indexation"],
  [BasicTypes.Modes, "Mode"],
  [BasicTypes.AmortizationModes, "AmortizationMode"],
  [BasicTypes.CorpActionTypes, "CorpActionType"],
  [BasicTypes.SwiftCodes, "SwiftCode"],
  [BasicTypes.OptionStyles, "OptionStyle"],
  [BasicTypes.Settlements, "Settlement"],
  [BasicTypes.QuotationModes, "QuotationMode"],
  [BasicTypes.StockExchange, "StockExchange"],
  //new fields implementation
  [BasicTypes.Depositaire, "Depositaires"],
  [BasicTypes.MarketType, "Market Types"],
  [BasicTypes.MaturityCode, "Maturity Codes"],
  [BasicTypes.QuotationType, "Quotation Types"],
  [BasicTypes.RateType, "Rate Types"],
  [BasicTypes.RoundingMethod, "Rounding Methods"],
  [BasicTypes.RiskCategory, "Risk Categoryies"],
  [BasicTypes.YieldFormula, "Yield Formulas"],
  [BasicTypes.QuantityType, "Quantity Types"],
  [BasicTypes.ValidationStatus, "Validation Statuses"],
  [BasicTypes.SocieteGestion, "Societes Gestion"],

  [BasicTypes.SecuritySector, "Security Sectors"],
  [BasicTypes.RateNature, "Rate Nature"],
  [BasicTypes.DateRollingConvention, "Date Rolling Convention"],
  [BasicTypes.SecteurGestion, "SecteurGestion"],
  [BasicTypes.QuotationNature, "QuotationNature"],
  [BasicTypes.RiskSecteur, "RiskSecteurs"],
  [BasicTypes.City, "Cities"],
  [BasicTypes.OpcvmFundType, "OPCVM Fund types"],
  [BasicTypes.DividendPolicy, "Dividend policy"],
]);

@Injectable({
  providedIn: "root",
})
export class BasicServiceFactory {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {}

  Get(t: BasicTypes) : BasicService {
    switch (t) {
      case BasicTypes.Calendar:
        return new CalendarService(this.env, this.http, this.datePipe);
      case BasicTypes.DateRolling:
        return new DateRollingService(this.env, this.http, this.datePipe);
      case BasicTypes.DayCount:
        return new DayCountService(this.env, this.http, this.datePipe);
      case BasicTypes.DayType:
        return new DayTypeService(this.env, this.http, this.datePipe);
      case BasicTypes.Frequency:
        return new FrequencyService(this.env, this.http, this.datePipe);
      case BasicTypes.AssetClasses:
        return new AssetClassesService(this.env, this.http, this.datePipe);
      case BasicTypes.Forms:
        return new FormsService(this.env, this.http, this.datePipe);
      case BasicTypes.EquityClasses:
        return new EquityClassesService(this.env, this.http, this.datePipe);
      case BasicTypes.EquityTypes:
        return new EquityTypesService(this.env, this.http, this.datePipe);
      case BasicTypes.Countries:
        return new CountriesService(this.env, this.http, this.datePipe);
      case BasicTypes.Currencies:
        return new CurrenciesService(this.env, this.http, this.datePipe);
      case BasicTypes.Sectors:
        return new SectorsService(this.env, this.http, this.datePipe);
      case BasicTypes.Seniorities:
        return new SenioritiesService(this.env, this.http, this.datePipe);
      case BasicTypes.Modes:
        return new ModesService(this.env, this.http, this.datePipe);
      case BasicTypes.AmortizationModes:
        return new AmortizationModesService(this.env, this.http, this.datePipe);
      case BasicTypes.CorpActionTypes:
        return new CorpActionTypesService(this.env, this.http, this.datePipe);
      case BasicTypes.SwiftCodes:
        return new SwiftCodesService(this.env, this.http, this.datePipe);
      case BasicTypes.OptionStyles:
        return new OptionStylesService(this.env, this.http, this.datePipe);
      case BasicTypes.Settlements:
        return new SettlementsService(this.env, this.http, this.datePipe);
      case BasicTypes.QuotationModes:
        return new QuotationModesService(this.env, this.http, this.datePipe);
      case BasicTypes.StockExchange:
        return new StockExchangeService(this.env, this.http, this.datePipe);
      case BasicTypes.Depositaire:
        return new DepositaireService(this.env, this.http, this.datePipe);
        case BasicTypes.DepositaireCentral:
          return new DepositaireCentralService(this.env, this.http, this.datePipe);
      case BasicTypes.MarketType:
        return new MarketTypeService(this.env, this.http, this.datePipe);
      case BasicTypes.MaturityCode:
        return new MaturityCodeService(this.env, this.http, this.datePipe);
      case BasicTypes.QuotationType:
        return new QuotationTypeService(this.env, this.http, this.datePipe);
      case BasicTypes.RateType:
        return new RateTypeService(this.env, this.http, this.datePipe);
      case BasicTypes.RoundingMethod:
        return new RoundingMethodService(this.env, this.http, this.datePipe);
      case BasicTypes.RiskCategory:
        return new RiskCategoryService(this.env, this.http, this.datePipe);
      case BasicTypes.YieldFormula:
        return new YieldFormulaService(this.env, this.http, this.datePipe);
      case BasicTypes.QuantityType:
        return new QuantityTypeService(this.env, this.http, this.datePipe);
      case BasicTypes.ValidationStatus:
        return new ValidationStatusService(this.env, this.http, this.datePipe);
      case BasicTypes.SocieteGestion:
        return new SocieteGestionService(this.env, this.http, this.datePipe);
      case BasicTypes.SecuritySector:
        return new SecuritySectorService(this.env, this.http, this.datePipe);
      case BasicTypes.RateNature:
        return new RateNatureService(this.env, this.http, this.datePipe);
      case BasicTypes.DateRollingConvention:
        return new DateRollingConventionService(
          this.env,
          this.http,
          this.datePipe
        );
      case BasicTypes.SecteurGestion:
        return new SecteurGestionService(this.env, this.http, this.datePipe);
      case BasicTypes.QuotationNature:
        return new QuotationNatureService(this.env, this.http, this.datePipe);
      case BasicTypes.RiskSecteur:
        return new RiskSecteurService(this.env, this.http, this.datePipe);
      case BasicTypes.City:
        return new CityService(this.env, this.http, this.datePipe);
      case BasicTypes.OpcvmFundType:
        return new OpcvmFundTypeService(this.env, this.http, this.datePipe);
      case BasicTypes.DividendPolicy:
        return new DividendPolicyService(this.env, this.http, this.datePipe);
      case BasicTypes.JourVL:
        return new JourVLService(this.env, this.http, this.datePipe);
      case BasicTypes.CategorieFiscale:
        return new CategorieFiscaleService(this.env, this.http, this.datePipe);
      case BasicTypes.ModeReglement:
        return new ModeReglementService(this.env, this.http, this.datePipe);
      case BasicTypes.StatutLegal:
        return new StatutLegalService(this.env, this.http, this.datePipe);
      default:
        return null;
    }
  }
}
