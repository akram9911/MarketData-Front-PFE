export interface ForexConfigRicDto {
  Ric: string;
  Description: string;
  PriceHistoryTemplate: boolean;
  EndOfDayTemplate: boolean;
  IntraDayTemplate: boolean;
  IsActive: boolean;
  SourceApi: string;
  Type: string;
  CurrencyID: number;
  CurrencyDestID: number;
  TenorDescriptionID: number;
  RateFactor: number;
}
