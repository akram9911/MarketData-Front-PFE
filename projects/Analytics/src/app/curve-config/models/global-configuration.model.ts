import { Folder } from "projects/Deals/src/app/common/basic.model";
import { BondCurveResult } from "../components/bond-curve-type/models/bond-curve-result.model";
import { FxForwardCurveResult } from "../components/fxforward-curve-type/models/fxforward-curve-result.model";
import { SwapCurveResult } from "../components/swap-curve-type/models/swap-curve-result.model";
import { PricingConfiguration } from "./pricing-configuration.model";

export class GlobalConfiguration {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Instrument: string;
  FolderID: number;
  Folder: Folder;
  PricingConfigurationID: number;
  PricingConfiguration: PricingConfiguration;
  BondCurveResults: BondCurveResult[];
  SwapCurveResults: SwapCurveResult[];
  FxForwardCurveResults: FxForwardCurveResult[];
}
