import { IModelAudit } from "src/app/core/models/model-audit";
import { AuditOperations } from "src/app/core/models/enums/audit-operations.enum";

export class BAMCurveAudit implements IModelAudit {
  BamCurveAuditID: number;
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  CreatedDate: Date;
  AuditOperation: AuditOperations;
  UserName: string;
  TradeDate: Date;
  MaturityDate: Date;
  Rate: number;

  public constructor(tradeDate?: Date, maturityDate?: Date, rate?: number) {
    this.TradeDate = tradeDate || null;
    this.MaturityDate = maturityDate || null;
    this.Rate = rate || null;
  }
}
