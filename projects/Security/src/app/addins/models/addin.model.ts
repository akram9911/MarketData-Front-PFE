import { IModel } from "src/app/core/models/model";

export class Addin implements IModel {
  RowVersion: number;
  CreatedOn: Date;
  Id: number;
  Name: string;
  Version: number;
}
