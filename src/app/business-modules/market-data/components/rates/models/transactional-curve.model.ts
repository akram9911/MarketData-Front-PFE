import { IModel } from "src/app/core/models/model";

export class TransactionCurve implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Rate: number;
  Volume: number;
  MaturityDate: Date;
  TransactionDate: Date;
  TradeDate: Date;
  Contributor: string;
  Type: string;
  SourceApi: string;
}
