import { IModelAudit } from "src/app/core/models/model-audit";

export class EmergencyLevelAudit implements IModelAudit {
  EmergencyLevelAuditID: number;
  AuditOperation: number;
  CreatedDate: Date;
  ID: number;
  RowVersion: number;
  UserName: string;
  CreatedOn: Date;
  Label: string;
}
