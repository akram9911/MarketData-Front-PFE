import { Fixing } from "../../../models/configuration.model";
import { CurveResult } from "../../curve-type-config/models/curve-result.model";
import { BondCurveResult } from "./bond-curve-result.model";

export class BondFixing {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Fixing: string;
  CurveResultID: number;
  CurveResult: CurveResult;
  BondCurveTypeID: number;
  BondCurveResult: BondCurveResult;
}
