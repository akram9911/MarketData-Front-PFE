import { IModelAudit } from "src/app/core/models/model-audit";
import { AuditOperations } from "src/app/core/models/enums/audit-operations.enum";
import { Currency } from "../../components/common/enums/currency.enum";

export class FXForwardAudit implements IModelAudit {
  FXForwardAuditID: number;
  AuditOperation: AuditOperations;
  UserName: string;
  ID: number;
  CreatedDate: Date;
  RowVersion: number;
  CreatedOn: Date;
  TradeDate: Date;
  MaturityDate: Date;
  Rate: number;
  CCY1: Currency;
  CCY2: Currency;

  public constructor(
    tradeDate?: Date,
    maturityDate?: Date,
    rate?: number,
    ccy1?: Currency,
    ccy2?: Currency
  ) {
    this.TradeDate = tradeDate || null;
    this.MaturityDate = maturityDate || null;
    this.Rate = rate || null;
    this.CCY1 = ccy1 || null;
    this.CCY2 = ccy2 || null;
  }
}
