export class EquityPnlResult {
  Position: Map<string, number>;
  PnlStates: Map<number, EquityPnlState>;
}

export class EquityPnlState {
  Netbrokerage: number;
  MarketPriceAtDealDate: number;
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


export class EquityPnlCriteria {
  SettlementDateStart: Date;
  SettlementDateEnd: Date;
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
  EndDate : Date;
}
