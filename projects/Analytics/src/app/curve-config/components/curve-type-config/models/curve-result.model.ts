import { BondCurveResult } from "../../bond-curve-type/models/bond-curve-result.model";
import { BondFixing } from "../../bond-curve-type/models/bond-fixing-config.model";
import { TenorDescription } from "../../curve-tenor-config/models/curve-tenor-config.model";
import { FxForwardCurveResult } from "../../fxforward-curve-type/models/fxforward-curve-result.model";
import { SwapCurveResult } from "../../swap-curve-type/models/swap-curve-result.model";
import { SwapFixing } from "../../swap-curve-type/models/swap-fixing.model";

export class CurveResult {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Name: string;
  Origin: string;
  Currency: string;
  BondFixings: BondFixing[];
  SwapFixings: SwapFixing[];
  BondCurveResults: BondCurveResult[];
  SwapCurveResults: SwapCurveResult[];
  FxForwardCurveResults: FxForwardCurveResult[];
  Tenors: TenorDescription[];
}
