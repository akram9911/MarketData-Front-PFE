import { FxForwardCurveResult } from "./fxforward-curve-result.model";

export class FxForwardSpread {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  FxForwardCurveTypeID: number;
  Tenor: string;
  Spread: number;
  FxForwardCurveType: FxForwardCurveResult;
}
