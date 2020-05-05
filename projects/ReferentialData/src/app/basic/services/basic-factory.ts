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
  QuotationModesService
} from "./basic.service";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { Injectable } from "@angular/core";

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
  QuotationModes
}

export const BasicTypesMap = new Map<number, string>([
  [BasicTypes.Calendar , 'Calendar'] ,
  [BasicTypes.Frequency , 'Frequency'] ,
  [BasicTypes.DateRolling , 'DateRolling'] ,
  [BasicTypes.DayCount , 'DayCount'] ,
  [BasicTypes.DayType , 'DayType'] ,
  [BasicTypes.AssetClasses , 'AssetClasses'] ,
  [BasicTypes.BondSubClass , 'BondSubClass'] ,
  [BasicTypes.Forms , 'Forms'] ,
  [BasicTypes.EquityClasses , 'EquityClasses'] ,
  [BasicTypes.EquityTypes , 'EquityTypes'] ,
  [BasicTypes.Countries , 'Countries'] ,
  [BasicTypes.Currencies , 'Currencies'] ,
  [BasicTypes.Sectors , 'Sectors'] ,
  [BasicTypes.Seniorities , 'Seniorities'] ,
  [BasicTypes.Indexations , 'Indexations'] ,
  [BasicTypes.Modes , 'Modes'] ,
  [BasicTypes.AmortizationModes , 'AmortizationModes'] ,
  [BasicTypes.CorpActionTypes , 'CorpActionTypes'] ,
  [BasicTypes.SwiftCodes , 'SwiftCodes'] ,
  [BasicTypes.OptionStyles , 'OptionStyles'] ,
  [BasicTypes.Settlements , 'Settlements'] ,
  [BasicTypes.QuotationModes , 'QuotationModes'] ,
]);


@Injectable({
  providedIn: "root"
})
export class BasicServiceFactory {
  constructor(protected http: HttpClient, protected datePipe: DatePipe) {}

  Get(t: BasicTypes) {
    switch (t) {
      case BasicTypes.Calendar:
        return new CalendarService(this.http, this.datePipe);
      case BasicTypes.DateRolling:
        return new DateRollingService(this.http, this.datePipe);
      case BasicTypes.DayCount:
        return new DayCountService(this.http, this.datePipe);
      case BasicTypes.DayType:
        return new DayTypeService(this.http, this.datePipe);
      case BasicTypes.Frequency:
        return new FrequencyService(this.http, this.datePipe);
      case BasicTypes.AssetClasses:
        return new AssetClassesService(this.http, this.datePipe);
      case BasicTypes.BondSubClass:
        return new BondSubClassService(this.http, this.datePipe);
      case BasicTypes.Forms:
        return new FormsService(this.http, this.datePipe);
      case BasicTypes.EquityClasses:
        return new EquityClassesService(this.http, this.datePipe);
      case BasicTypes.EquityTypes:
        return new EquityTypesService(this.http, this.datePipe);
      case BasicTypes.Countries:
        return new CountriesService(this.http, this.datePipe);
      case BasicTypes.Currencies:
        return new CurrenciesService(this.http, this.datePipe);
      case BasicTypes.Sectors:
        return new SectorsService(this.http, this.datePipe);
      case BasicTypes.Seniorities:
        return new SenioritiesService(this.http, this.datePipe);
      case BasicTypes.Indexations:
        return new IndexationsService(this.http, this.datePipe);
      case BasicTypes.Modes:
        return new ModesService(this.http, this.datePipe);
      case BasicTypes.AmortizationModes:
        return new AmortizationModesService(this.http, this.datePipe);
      case BasicTypes.CorpActionTypes:
        return new CorpActionTypesService(this.http, this.datePipe);
      case BasicTypes.SwiftCodes:
        return new SwiftCodesService(this.http, this.datePipe);
      case BasicTypes.OptionStyles:
        return new OptionStylesService(this.http, this.datePipe);
      case BasicTypes.Settlements:
        return new SettlementsService(this.http, this.datePipe);
      case BasicTypes.QuotationModes:
        return new QuotationModesService(this.http, this.datePipe);
      default:
        return null;
    }
  }
}
