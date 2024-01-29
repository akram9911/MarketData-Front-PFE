import { IModel } from "src/app/core/models/model";

export class Bond implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  ChainRIC: string;
  Description: string;
  Ric: string;
  PriceHistoryTemplate: boolean;
  EndOfDayTemplate: boolean;
  IntraDayTemplate: boolean;
  IsActive: boolean;
}
