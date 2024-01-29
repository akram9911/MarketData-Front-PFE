import { IModel } from "src/app/core/models/model";
import { Compounding } from "../../components/common/enums/compounding.enum";
import { CurveTable } from "../../components/common/enums/curve-table.enum";

export class TenorConfig implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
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
