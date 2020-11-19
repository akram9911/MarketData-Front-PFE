

export class BondSeedDto  {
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

export class FxSpotSeedDto {
  FxSpotCount: number;
  CCY1: number[];
  CCY2 : number[];
  DealStatuses: number[];
  Folders: number[];
  Users: number[];
  CounterParties: number[];
  TradeDateStart: Date;
  TradeDateEnd: Date;
  ValueDateStart: Date;
  ValueDateEnd: Date;

  public constructor(init?: Partial<FxSpotSeedDto>) {
    Object.assign(this, init);
  }
}
export class FxForwardSeedDto {
  FxForwardCount: number;
  CCY1: number[];
  CCY2 : number[];
  DealStatuses: number[];
  Folders: number[];
  Users: number[];
  CounterParties: number[];
  TradeDateStart: Date;
  TradeDateEnd: Date;
  ValueDateStart: Date;
  ValueDateEnd: Date;
  MaturityDateStart: Date;
  MaturityDateEnd: Date;

  public constructor(init?: Partial<FxForwardSeedDto>) {
    Object.assign(this, init);
  }
}

export class SwapSeedDto {
  SwapCount: number;
  DealStatuses: number[];
  Folders: number[];
  Users: number[];
  CounterParties: number[];
  TradeDateStart: Date;
  TradeDateEnd: Date;
  MaturityDateStart: Date;
  MaturityDateEnd: Date;

  public constructor(init?: Partial<SwapSeedDto>) {
    Object.assign(this, init);
  }
}

export class RepoSeedDto {
  RepoCount: number;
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
  MaturityDateStart: Date;
  MaturityDateEnd: Date;

  public constructor(init?: Partial<RepoSeedDto>) {
    Object.assign(this, init);
  }
}

export class IamSeedDto{
  IamCount: number;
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
  MaturityDateStart: Date;
  MaturityDateEnd: Date;

  public constructor(init?: Partial<IamSeedDto>) {
    Object.assign(this, init);
  }
}
