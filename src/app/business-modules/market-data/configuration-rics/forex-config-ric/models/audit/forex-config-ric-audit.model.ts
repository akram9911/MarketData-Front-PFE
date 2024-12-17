export interface ForexConfigRicAudit {
  ForexAuditID: number;
  AuditOperation: string;
  CreatedDate: Date;
  ID: number;
  RowVersion: number;
  UserName: string;
  CreatedOn: Date;
  Description: string;
  Type: string;
  CurrencyID: number;
  CurrencyDestID: number;
  TenorDescriptionID: number;
  Ric: string;
  PriceHistoryTemplate: boolean;
  EndOfDayTemplate: boolean;
  IntraDayTemplate: boolean;
  IsActive: boolean;
  SourceApi: string;
  RateFactor: string;
}
