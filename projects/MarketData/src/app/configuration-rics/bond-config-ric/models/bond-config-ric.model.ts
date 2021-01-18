export interface BondConfigRic {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  ChainRIC: string;
  Description: string;
  Ric: string;
  PriceHistoryTemplate: boolean;
  EndOfDayTemplate: boolean;
  IntraDayTemplate: boolean;
  IsActive: boolean;
  SourceApi: string;
}
