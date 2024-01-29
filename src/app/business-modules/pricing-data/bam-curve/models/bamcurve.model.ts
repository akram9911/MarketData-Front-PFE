import { IModel } from "src/app/core/models/model";

export class BAMCurve implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  TradeDate: Date;
  MaturityDate: Date;
  Rate: number;

  public constructor(tradeDate?: Date, maturityDate?: Date, rate?: number) {
    this.TradeDate = tradeDate || null;
    this.MaturityDate = maturityDate || null;
    this.Rate = rate || null;
  }
}
