export class BasicModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date
  ShortName: string;
  Name: string;
  KPLUSId : number;
  Description : string
}

export class ClearingMode extends BasicModel {}
export class CounterParty extends BasicModel {}
export class LegType extends BasicModel {}
export class Folder extends BasicModel {}
export class FloatingRate extends BasicModel {}
export class User extends BasicModel {}
export class Currency extends BasicModel {}
export class Seller extends BasicModel {}
export class Purpose extends BasicModel {}
export class Correspondant extends BasicModel {}
export class DealStatus extends BasicModel {}
export class DealType extends BasicModel {}
export class InputMode extends BasicModel {}
export class Broker extends BasicModel {}



