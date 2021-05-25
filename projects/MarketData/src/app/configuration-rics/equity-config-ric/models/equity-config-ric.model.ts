export interface EquityConfigRic {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Description: string;
  Type: string;
  Ric: string;
  PriceHistoryTemplate: boolean;
  EndOfDayTemplate: boolean;
  IntraDayTemplate: boolean;
  IsActive: boolean;
  SourceApi: string;
}
