export interface EquityConfigRicDto {
  Ric: string;
  Description: string;
  PriceHistoryTemplate: boolean;
  EndOfDayTemplate: boolean;
  IntraDayTemplate: boolean;
  IsActive: boolean;
  Type: string;
  SourceApi: string;
  CurrencyID: number;
}
