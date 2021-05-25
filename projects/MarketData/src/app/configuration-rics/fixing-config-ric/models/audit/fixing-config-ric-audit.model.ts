export interface FixingConfigRicAudit {
  FixingAuditID: number;
  AuditOperation: string;
  CreatedDate: Date;
  ID: number;
  RowVersion: number;
  UserName: string;
  CreatedOn: Date;
  Description: string;
  IndexDescriptionID: number;
  CurrencyID: number;
  TenorDescriptionID: number;
  Ric: string;
  PriceHistoryTemplate: boolean;
  EndOfDayTemplate: boolean;
  IntraDayTemplate: boolean;
  IsActive: boolean;
  SourceApi: string;
}
