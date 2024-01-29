import { IModel } from "src/app/core/models/model";
import { TenorUnit } from "../../components/common/enums/tenor-units.enum";

export class Tenor implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Name: string;
  Value: number;
  Unit: TenorUnit;

  public constructor(name?: string, value?: number, unit?: TenorUnit) {
    this.Name = name || null;
    this.Value = value || null;
    this.Unit = unit || null;
  }
}
