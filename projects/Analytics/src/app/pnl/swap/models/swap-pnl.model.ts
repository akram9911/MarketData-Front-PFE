import { TenorEnum } from "../../../swap-pricer/models/swap-pricing.model";
import { TimeSensitivities } from "../../bond/models/bond-pnl-stat.model";

export class SwapPnlResult {
  PnlStates: Map<number, SwapPNLState>;
}

export class SwapPNLState {
  PnlExplain: SwapPnlExplain;
  Funding: number;
  LegOneCash: number;
  LegTwoCash: number;
  LegOneInterest: number;
  LegTwoInterest: number;
  CashFromNominalExchange: CashFromNominalExchange;
  PnlDate: Date;
  StartDate: Date;
  Pnl: number;
  GrossCarry: number;
  SalesPnl: number;
  Cash: number;
  Interest: number;
  MarketPriceAtStartDate: number;
  MarketPriceAtPnlDate: number;
}

export class SwapPnlExplain {
  LegOneDiscountingMarketExplain: Map<TenorEnum, number>;
  LegOneTimeExplain: Map<TimeSensitivities, number>;
  LegTwoDiscountingMarketExplain: Map<TenorEnum, number>;
  LegTwoTimeExplain: Map<TimeSensitivities, number>;
  LegOneProjectionMarketExplain: Map<TenorEnum, number>;
  LegTwoProjectionMarketExplain: Map<TenorEnum, number>;
  LegOneSpotExplain: number;
  LegTwoSpotExplain: number;
  SwapExplain: number;
}

export class CashFromNominalExchange {
  LegOneCcyCash: number;
  LegTwoCcyCash: number;
  LegOneForeignCcyCash: number;
  LegTwoForeignCcyCash: number;
}

export class SwapPnlCriteria {
  TradeDateStart: string;
  TradeDateEnd: string;
  MaturityDateStart: string;
  MaturityDateEnd: string;
  Folder: string;
  DealStatus: string;
  User: string;
  CounterParty: string;

  StartDate: Date;
  EndDate: Date;
}
