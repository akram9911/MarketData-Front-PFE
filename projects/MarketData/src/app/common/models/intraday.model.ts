import { IModel } from 'src/app/core/models/model';

export class IntraDay implements IModel{
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  PreviousClosePrice: number;
  MaturityDate: Date;
  DssSnapTime: Date;
  DssLastUpdateTime: Date;
  PrimaryActivity: number;
  SecondaryActivity: number;
  ValueDate: Date;
  ContributorShortName: string;
  ContributorLocationCode: string;
  Term: string;
  SecondaryVolume1: number;
  GeneralValue2Date: Date;
  BasisPointValue: number;
  ModifiedDuration: number;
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
  Duration : any
}
