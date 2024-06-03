import { IModel } from "src/app/core/models/model";

export class EndOfDay implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  PreviousClosePrice: number;
  OfficialClosePrice: number;
  MaturityDate: Date;
  ClosePrice: number;
  Yield: number;
  StartDate: Date;
  ContributorCode: string;
  ContributorCodeDescription: string;
  Isin: string;
  Ticker: string;
  SecurityDescription: string;
  Ric: string;
  AssetStatus: string;
  TradeDate: Date;
  CurrencyCode: string;
  OpenPrice: number;
  AskPrice: number;
  HighPrice: number;
  LowPrice: number;
  MidPrice: number;
  BidPrice: number;
  ExchangeCode: string;
  ExchangeDescription: string;
  InstrumentID: string;
  Volume: number;
  AccruedInterest: number;
  LastUpdatedClosePrice: number;
  LastUpdatedClosePriceDate: Date;
  UniversalClosePrice: number;
  UniversalClosePriceDate: Date;
}
