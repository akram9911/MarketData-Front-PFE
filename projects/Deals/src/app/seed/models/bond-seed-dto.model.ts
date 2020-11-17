export class BondSeedDto {
  BondCount: number;
  Currencies: number[];
  DealTypes: number[];
  DealStatuses: number[];
  Folders: number[];
  Users: number[];
  CounterParties: number[];
  TradeDateStart: Date;
  TradeDateEnd: Date;
  ValueDateStart: Date;
  ValueDateEnd: Date;

  public constructor(init?: Partial<BondSeedDto>) {
    Object.assign(this, init);
  }
}
