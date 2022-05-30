import { CurveResult } from "projects/Analytics/src/app/curve-config/components/curve-type-config/models/curve-result.model";
import { Fixing } from "projects/Analytics/src/app/curve-config/models/configuration.model";


export class SwapFixing {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  FixingID: number;
  CurveResultID: number;
  CurveResult: CurveResult;
  Fixing: Fixing;
}
