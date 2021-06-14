import { IModelAudit } from "src/app/core/models/model-audit";

export class DssFieldAudit implements IModelAudit {
  DssFieldAuditID: number;
  AuditOperation: string;
  CreatedDate: Date;
  ID: number;
  RowVersion: number;
  UserName: string;
  CreatedOn: Date;
  DssDescription: string;
  FiledName: string;
  FieldType: string;
  ExtractionTemplate: string;
  IsActive: boolean;

  static describe(instance): Array<string> {
    return Object.getOwnPropertyNames(instance);
  }
}
