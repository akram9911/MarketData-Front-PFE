export interface EquityConfigRicAudit {
  EquityAuditID: number;
  AuditOperation: string;
  CreatedDate: Date;
  ID: number;
  RowVersion: number;
  UserName: string;
  CreatedOn: Date;
  Description: string;
  Type: string;
  Ric: string;
  PriceHistoryTemplate: boolean;
  EndOfDayTemplate: boolean;
  IntraDayTemplate: boolean;
  IsActive: boolean;
  SourceApi: string;
  CurrencyID: number;
}
