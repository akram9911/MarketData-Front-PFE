import { FxForwardCurveType } from "./fxforward-curve-type.model";

export class FxForwardSpread {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  FxForwardCurveTypeID: number;
  Tenor: string;
  Spread: number;
  FxForwardCurveType: FxForwardCurveType;
}
