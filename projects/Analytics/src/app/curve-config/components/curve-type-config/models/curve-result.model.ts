import { BondCurveResult } from "../../../wizards/update-configuration/instrument-dialogs/update-bond-curve/models/bond-curve-result.model";
import { BondFixing } from "../../../wizards/update-configuration/instrument-dialogs/update-bond-curve/models/bond-fixing.model";
import { FxForwardCurveResult } from "../../../wizards/update-configuration/instrument-dialogs/update-fxforward-curve-type/models/fxforward-curve-result.model";
import { SwapCurveResult } from "../../../wizards/update-configuration/instrument-dialogs/update-swap-curve/models/swap-curve-result.model";
import { SwapFixing } from "../../../wizards/update-configuration/instrument-dialogs/update-swap-curve/models/swap-fixing.model";
import { TenorDescription } from "../../curve-tenor-config/models/curve-tenor-config.model";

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
