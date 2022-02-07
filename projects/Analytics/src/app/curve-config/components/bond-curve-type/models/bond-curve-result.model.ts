import { CurveTypeConfig } from "../../curve-type-config/models/curve-type-config.model";
import { InstrumentConfiguration } from "../../instrument-configuration/models/instrument-configuration.model";
import { BondFixing } from "./bond-fixing-config.model";

export class BondCurveResult {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Curve: string;
  Currency: string;
  CurveTypeConfigID: number;
  IsBasedOnCustomFixing: boolean;
  InstrumentConfigID: number;
  IsBDT: boolean;
  Indexation: string;
  InstrumentConfig: InstrumentConfiguration;
  CurveTypeConfig: CurveTypeConfig;
  BondFixings : BondFixing[]
}
