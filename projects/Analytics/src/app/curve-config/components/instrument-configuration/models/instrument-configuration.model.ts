import { Folder } from "projects/Deals/src/app/common/basic.model";
import { Configuration, Desk } from "../../../models/configuration.model";

export class InstrumentConfiguration {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;

  Name: string;
  FolderID: number;
  DeskID: number;
  Instrument: Instrument;
  ConfigID: number;
  IsDefault: boolean;
  Config: Configuration;
  Folder: Folder;
  Desk: Desk;
  BondCurveTypes: any[];
  SwapCurveTypes: any[];
}

export enum Instrument {
  SwapDeal = 1,
  BondDeal,
}

export const InstrumentMap = new Map<number, string>([
  [Instrument.SwapDeal , "SwapDeal"],
  [Instrument.BondDeal , "BondDeal"],
])
