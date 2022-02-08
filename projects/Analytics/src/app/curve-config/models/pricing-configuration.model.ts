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
