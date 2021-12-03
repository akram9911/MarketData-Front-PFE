export class FxSpotPnlResult {
  PnlStates: Map<number, FxSpotPnlState>;
}

export class FxSpotPnlState {
  MarketPriceAtDealDate: number;
  Funding: number;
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
