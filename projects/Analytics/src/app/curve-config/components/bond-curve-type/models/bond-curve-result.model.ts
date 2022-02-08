import { CurveResult } from "../../curve-type-config/models/curve-result.model";
import { InstrumentConfiguration } from "../../instrument-configuration/models/instrument-configuration.model";
import { BondFixing } from "./bond-fixing-config.model";

export class BondCurveResult {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Curve: string;
  Currency: string;
  CurveResultID: number;
  IsBasedOnCustomFixing: boolean;
  InstrumentConfigID: number;
  IsBDT: boolean;
  Indexation: string;
  InstrumentConfig: InstrumentConfiguration;
  CurveResult: CurveResult;
  BondFixings : BondFixing[]
}
