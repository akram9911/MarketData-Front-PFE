import { IModelAudit } from "src/app/core/models/model-audit";

export class RequestTypeAudit implements IModelAudit {
  TypeRequestAuditID: number;
  AuditOperation: number;
  CreatedDate: Date;
  ID: number;
  RowVersion: number;
  UserName: string;
  CreatedOn: Date;
  Name: string;
  DisplayName: string;
}
