import { IModel } from "src/app/core/models/model";

/**
 * Type Request Model
 */
export class RequestType implements IModel {
  ID: number;
  Name: string;
  DisplayName: string;
  RowVersion: number;
  CreatedOn: Date;
}
