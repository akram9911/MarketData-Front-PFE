import { Fixing } from "../../../models/configuration.model";
import { CurveTypeConfig } from "../../curve-type-config/models/curve-type-config.model";

export class BondFixingConfig {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  FixingID: number;
  CurveTypeConfigID: number;
  CurveTypeConfig: CurveTypeConfig;
  Fixing: Fixing;
}
