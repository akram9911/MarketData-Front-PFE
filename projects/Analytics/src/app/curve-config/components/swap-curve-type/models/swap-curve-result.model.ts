import { CurveTypeConfig } from "../../curve-type-config/models/curve-type-config.model";
import { InstrumentConfiguration } from "../../instrument-configuration/models/instrument-configuration.model";
import { SwapFixing } from "./swap-fixing.model";

export class SwapCurveResult {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Curve: string;
  Currency: string;
  CurveTypeConfigID: number;
  InstrumentConfigID: number;
  IsBasedOnCustomFixing: boolean;
  InstrumentConfig: InstrumentConfiguration;
  CurveTypeConfig: CurveTypeConfig;
  SwapFixingConfigs : SwapFixing[]
}
