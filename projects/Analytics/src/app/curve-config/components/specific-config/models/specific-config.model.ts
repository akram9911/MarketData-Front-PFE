import { Configuration } from "../../../models/configuration.model";
import { CurveResult } from "../../curve-type-config/models/curve-result.model";

export class SpecificConfig {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;

  Instrument: string;
  DealID: number;
  ConfigID: number;
  CurveResultID: number;
  Config: Configuration;
  CurveResult: CurveResult;
}
