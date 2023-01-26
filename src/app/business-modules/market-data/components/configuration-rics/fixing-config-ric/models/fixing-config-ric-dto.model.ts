export interface FixingConfigRicDto {
  Ric: string;
  Description: string;
  PriceHistoryTemplate: boolean;
  EndOfDayTemplate: boolean;
  IntraDayTemplate: boolean;
  IsActive: boolean;
  IndexDescriptionID: number;
  CurrencyID: number;
  TenorDescriptionID: number;
  SourceApi: string;
}
