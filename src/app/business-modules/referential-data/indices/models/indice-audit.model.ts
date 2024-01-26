import { IModelAudit } from "src/app/core/models/model-audit";

export class IndiceAudit implements IModelAudit {
  IndiceAuditID: number;
  RowVersion: number;
  CreatedDate: Date;
  ID: number;
  AuditOperations: string
  UserName: string;
  CreatedOn: Date;
  Isin: string;
  ReutersCode: string;
  Ticker: string;
  CodeMnemonique: string;
  Name: string;
  LongName: string;
  ZoneGeographique: string;
  Gestionnaire: string;
  Superviseur: string;
  ValeurBase: number;
  FacteurPlafonnement: number;
  CurrencyID: number;
  QuotationModeID: number;
  MarketTypeID: number;
  StockExchangeID: number;
  FrequenceRevisionID: number;
  TypeIndiceID: number;
  NatureIndiceID: number;
}
