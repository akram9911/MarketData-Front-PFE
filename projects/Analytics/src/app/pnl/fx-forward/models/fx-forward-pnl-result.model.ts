import { TenorEnum } from "../../../pricers/swap/models/swap-pricing.model";
import { TimeSensitivities } from "../../bond/models/bond-pnl.model";

export class FxForwardPnlResult {
  PnlStates: Map<number, FxForwardPnlState>;
}

export class FxForwardPnlState {
  MarketPriceAtDealDate: number;
  Funding: number;
  PnlExplain: FxForwardPnlExplain;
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

export class FxForwardPnlExplain {
  Ccy1DiscountingMarketExplain: Map<TenorEnum, number>;
  Ccy2DiscountingMarketExplain: Map<TenorEnum, number>;
  TimeExplain: Map<TimeSensitivities, number>;
  SpotExplain: number;
  Explain: number;
}
