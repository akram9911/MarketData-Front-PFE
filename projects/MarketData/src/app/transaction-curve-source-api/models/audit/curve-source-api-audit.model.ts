import { IModelAudit } from "src/app/core/models/model-audit";

export class TransactionCurveSourceApiAudit implements IModelAudit {
  TransactionCurveSourceApiAuditID: number;
  AuditOperation: string;
  CreatedDate: Date;
  ID: number;
  RowVersion: number;
  UserName: string;
  CreatedOn: Date;
  Type: string;
  SourceApi: string;
}
