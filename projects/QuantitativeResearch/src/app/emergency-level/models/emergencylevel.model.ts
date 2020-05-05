import { IModel } from "src/app/core/models/model";

export class EmergencyLevel implements IModel {
  ID: number;
  Label: string;
  RowVersion: number;
  CreatedOn: Date;
}
