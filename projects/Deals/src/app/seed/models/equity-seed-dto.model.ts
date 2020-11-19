export class EquitySeedDto {
  EquityCount: number;
  Currencies: number[];
  DealTypes: number[];
  DealStatuses: number[];
  Folders: number[];
  Users: number[];
  CounterParties: number[];
  TradeDateStart: Date;
  TradeDateEnd: Date;
  SettlementDateStart: Date;
  SettlementDateEnd: Date;

  public constructor(init?: Partial<EquitySeedDto>) {
    Object.assign(this, init);
  }
}
