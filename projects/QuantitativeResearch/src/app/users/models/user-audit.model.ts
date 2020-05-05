import { IModelAudit } from "src/app/core/models/model-audit";
import { AuditOperations } from "src/app/core/models/enums/audit-operations.enum";

export class UserAudit implements IModelAudit {
  UserAuditID: number;
  AuditOperation: AuditOperations;
  CreatedDate: Date;
  ID: number;
  RowVersion: number;
  UserName: string;
  CreatedOn: Date;
  RequestID?: any;
  Login: string;
  Email: string;
  IsActif: boolean;
}
