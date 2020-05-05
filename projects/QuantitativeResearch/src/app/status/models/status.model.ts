import { IModel } from "src/app/core/models/model";

export class Status implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Name: string;
  DisplayName: string;
}
