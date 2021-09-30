import { TenorEnum } from "../../../swap-pricer/models/swap-pricing.model";

export class BondPnlStat {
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
