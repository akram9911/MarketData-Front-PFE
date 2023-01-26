export interface CurveConfigRicAudit {
  CurveAuditID: number;
  AuditOperation: string;
  CreatedDate: Date;
  CreatedOn: Date;
  ID: number;
  RowVersion: number;
  UserName: string;
  ChainRic: string;
  InternalCurveType: string;
  Type: string;
  PriceHistoryTemplate: boolean;
  EndOfDayTemplate: boolean;
  IntraDayTemplate: boolean;
  IsActive: boolean;
  CurrencyID: number;
  CurrencyDestID: number;
  TenorDescriptionID: number;
  IssuerID: number;
  CountryID: number;
}
