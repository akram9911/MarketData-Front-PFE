import { Entity } from "./entity.model";

export class Property {
  Id: number;
  Name: string;
  EntityId: number;
  RowVersion: number;
  CreatedOn: Date;
}
