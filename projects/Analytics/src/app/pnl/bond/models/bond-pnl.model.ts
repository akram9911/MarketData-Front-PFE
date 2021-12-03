import { TenorEnum } from "../../../pricers/swap/models/swap-pricing.model";

export class BondPnlState {
  Funding: number;
  Pnl: number;
  TimeSensiAtPnlDate: [{ key: TimeSensitivities; value: number }];
  MarketSensiAtPnlDate: [{ key: TenorEnum; value: number }];
  NewDealsAtPnlDate: number;
  TimePnlExplain: [{ key: TimeSensitivities; value: number }];
  MarketPnlExplain: [{ key: TenorEnum; value: number }];
  PnlDate: Date;
  StartDate: Date;
  GrossCarry: number;
  SalesPnl: number;
  Cash: number;
  Interest: number;
  MarketPriceAtStartDate: number;
  MarketPriceAtPnlDate: number;
}

export enum TimeSensitivities {
  Time,
  Slide,
  Funding,
}

export class BondPnlResult {
  Position: Map<string, number>;
  PnlStates: Map<number, BondPnlState>;
}


export class BondPnlCriteria {
  ValueDateStart: Date;
  ValueDateEnd: Date;
  Isin: string;
  TradeDateStart: Date;
  TradeDateEnd: Date;
  Folder: string;
  Currency: string;
  DealType: string;
  DealStatus: string;
  User: string;
  Cpty: string;
  StartDate : Date;
  EndDate: Date;
}
