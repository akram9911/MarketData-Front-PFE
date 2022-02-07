import { CurveTypeConfig } from "../../curve-type-config/models/curve-type-config.model";
import { InstrumentConfiguration } from "../../instrument-configuration/models/instrument-configuration.model";

export class FxForwardCurveResult {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Currency: string;
  CurveTypeConfigID: number;
  InstrumentConfigID: number;
  InstrumentConfig: InstrumentConfiguration;
  CurveTypeConfig: CurveTypeConfig;
  /* FxForwardSpreads: FxForwardSpread[]; */
}
