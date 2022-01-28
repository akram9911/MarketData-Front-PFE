import { Folder } from "projects/Deals/src/app/common/basic.model";
import { Configuration, Desk } from "../../../models/configuration.model";

export class InstrumentConfiguration {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;

  Name: string;
  FolderID: number;
  DeskID: number;
  Instrument: string;
  ConfigID: number;
  IsDefault: boolean;
  Config: Configuration;
  Folder: Folder;
  Desk: Desk;
  CurveConfigurationType: string;
  BondCurveTypes: any[];
  SwapCurveTypes: any[];

  DealConfigs: DealConfig[];
}

export enum Instrument {
  SwapDeal = 1,
  BondDeal,
  FxForwardDeal,
}

export const InstrumentMap = new Map<number, string>([
  [Instrument.SwapDeal, "SwapDeal"],
  [Instrument.BondDeal, "BondDeal"],
  [Instrument.FxForwardDeal, "FxForwardDeal"],
]);

export class DealConfig {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  DealID: number;
  Instrument: string;
}
