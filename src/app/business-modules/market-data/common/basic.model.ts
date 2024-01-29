import { IModel } from "src/app/core/models/model";

export class BasicModel implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  ShortName: string;
}

export class Currency extends BasicModel {}

export class TenorDescription extends BasicModel {
  Order: number;
}

export class IndexDescription extends BasicModel {}

export class Issuer extends BasicModel {}

export class Country extends BasicModel {}
