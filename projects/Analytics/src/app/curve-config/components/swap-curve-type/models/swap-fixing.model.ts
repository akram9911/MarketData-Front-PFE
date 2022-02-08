import { Fixing } from "../../../models/configuration.model";
import { CurveResult } from "../../curve-type-config/models/curve-result.model";

export class SwapFixing {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  FixingID: number;
  CurveResultID: number;
  CurveResult: CurveResult;
  Fixing: Fixing;
}
