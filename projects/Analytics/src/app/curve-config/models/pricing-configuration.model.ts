import { Desk } from "./configuration.model";
import { GlobalConfiguration } from "./global-configuration.model";
import { SpecificConfiguration } from "./specific-configuration.model";

export class PricingConfiguration {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Name: string;
  IsDefault: boolean;
  DeskID: number;
  Desk: Desk;
  GlobalConfigurations: GlobalConfiguration[];
  SpecificConfigurations: SpecificConfiguration[];
}

export class PricingConfigurationDto {
  Name: string;
  IsDefault: boolean;
  DeskID: number;
  GlobalConfigurations: GlobalConfigurationDto[];
  SpecificConfigurations: SpecificConfigurationsDto[];
}

export class GlobalConfigurationDto {
  Instrument: string;
  BondCurveResults: any;
  SwapCurveResults: any;
  FxForwardCurveResults: any;
  Folders: { ID: number }[];
}

export class SpecificConfigurationsDto {
  Instrument: string;
  Deals: { ExternalID : number }[];
  SpecificBondCurveResults: any[];
  SpecificSwapCurveResults: any[];
  SpecificFxForwardCurveResults: any[];
}
