import { Fixing } from "../../../models/configuration.model";
import { CurveTypeConfig } from "../../curve-type-config/models/curve-type-config.model";
import { BondCurveResult } from "./bond-curve-result.model";

export class BondFixing {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Fixing: string;
  CurveTypeConfigID: number;
  CurveTypeConfig: CurveTypeConfig;
  BondCurveTypeID: number;
  BondCurveResult: BondCurveResult;
}
