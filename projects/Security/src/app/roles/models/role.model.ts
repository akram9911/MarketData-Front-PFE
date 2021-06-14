import { IModel } from "src/app/core/models/model";

export class Role implements IModel {
  RowVersion: number;
  CreatedOn: Date;
  Id: number;
  Name: string;
}
