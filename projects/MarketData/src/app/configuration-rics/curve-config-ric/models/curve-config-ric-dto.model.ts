export interface CurveConfigRicDto {
  Ric: string;
  Name : string;
  CurveDescriptionID: number;
  PriceHistoryTemplate: boolean;
  EndOfDayTemplate: boolean;
  IntraDayTemplate: boolean;
  IsActive: boolean;
  ChainRic: string;
  InternalCurveType: string;
  Type: string;
  CurrencyID: number;
  CurrencyDestID: number;
  TenorDescriptionID: number;
  IssuerID: number;
  CountryID: number;
}
