import { IModelAudit } from "src/app/core/models/model-audit";
import { AuditOperations } from "src/app/core/models/enums/audit-operations.enum";
import { CurveTable } from "../../components/common/enums/curve-table.enum";
import { Compounding } from "../../components/common/enums/compounding.enum";

export class TenorConfigAudit implements IModelAudit {
  TenorConfigAuditID: number;
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  CreatedDate: Date;
  AuditOperation: AuditOperations;
  UserName: string;
  TenorID: number;
  CurveTable: CurveTable;
  Compounding: Compounding;
  DefaultSpread: number;

  public constructor(
    curveTable?: CurveTable,
    compounding?: Compounding,
    defaultSpread?: number
  ) {
    this.CurveTable = curveTable || null;
    this.Compounding = compounding || null;
    this.DefaultSpread = defaultSpread || null;
  }
}
