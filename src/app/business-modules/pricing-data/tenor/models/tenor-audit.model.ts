import { IModelAudit } from "src/app/core/models/model-audit";
import { AuditOperations } from "src/app/core/models/enums/audit-operations.enum";
import { TenorUnit } from "../../components/common/enums/tenor-units.enum";

export class TenorAudit implements IModelAudit {
  TenorAuditID: number;
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  CreatedDate: Date;
  AuditOperation: AuditOperations;
  UserName: string;
  Name: string;
  Value: number;
  Unit: TenorUnit;

  public constructor(name: string, value: number, unit: TenorUnit) {
    this.Name = name;
    this.Value = value;
    this.Unit = unit;
  }
}
