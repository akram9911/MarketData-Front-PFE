import { CurveResult } from "projects/Analytics/src/app/curve-config/components/curve-type-config/models/curve-result.model";
import { InstrumentConfiguration } from "projects/Analytics/src/app/curve-config/components/instrument-configuration/models/instrument-configuration.model";

export class FxForwardCurveResult {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Currency: string;
  CurveResultID: number;
  InstrumentConfigID: number;
  InstrumentConfig: InstrumentConfiguration;
  CurveResult: CurveResult;
  /* FxForwardSpreads: FxForwardSpread[]; */
}
