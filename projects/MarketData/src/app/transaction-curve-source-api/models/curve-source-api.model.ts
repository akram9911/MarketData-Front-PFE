import { IModel } from "src/app/core/models/model";

export class TransactionCurveSourceApi implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Type: string;
  SourceApi: string;
}
