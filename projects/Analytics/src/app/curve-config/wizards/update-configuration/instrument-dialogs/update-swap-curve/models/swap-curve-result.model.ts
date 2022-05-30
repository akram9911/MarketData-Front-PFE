
import { CurveResult } from "projects/Analytics/src/app/curve-config/components/curve-type-config/models/curve-result.model";
import { InstrumentConfiguration } from "projects/Analytics/src/app/curve-config/components/instrument-configuration/models/instrument-configuration.model";
import { SwapFixing } from "./swap-fixing.model";

export class SwapCurveResult {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Curve: string;
  Currency: string;
  CurveResultID: number;
  InstrumentConfigID: number;
  IsBasedOnCustomFixing: boolean;
  InstrumentConfig: InstrumentConfiguration;
  CurveResult: CurveResult;
  SwapFixingConfigs : SwapFixing[]
}
