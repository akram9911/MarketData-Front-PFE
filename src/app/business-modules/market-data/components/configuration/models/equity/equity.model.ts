import { IModel } from "src/app/core/models/model";

export class Equity implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Description: string;
  Type: string;
  Ric: string;
  PriceHistoryTemplate: boolean;
  EndOfDayTemplate: boolean;
  IntraDayTemplate: boolean;
  IsActive: boolean;
}
