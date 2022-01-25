import { Configuration } from "../../../models/configuration.model";
import { CurveTypeConfig } from "../../curve-type-config/models/curve-type-config.model";

export class SpecificConfig {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;

  Instrument: string;
  DealID: number;
  ConfigID: number;
  CurveTypeConfigID: number;
  Config: Configuration;
  CurveTypeConfig: CurveTypeConfig;
}
