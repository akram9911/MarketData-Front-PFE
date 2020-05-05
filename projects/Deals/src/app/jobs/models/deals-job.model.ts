import { IModel } from "src/app/core/models/model";

export class DealsJob implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Name: string;
  StartDate: Date;
  EndDate: Date;
  PeriodMinutes: string;
}
