import { IModel } from "src/app/core/models/model";

export class CorporateActionDto implements IModel {
  CorpActionTypeID: number;
  CurrencyID: number;
  UnderlyingSecurityIsin: string;
  NewIsin: string;
  ParityIn: number;
  ParityOut: number;
  Price: number;
  RecordDate: string;
  ExDate: string;
  PaymentDate: string;
  LastTradingDate: string;
  OptionPeriodStart: string;
  OptionPeriodEnd: string;
  SwiftCodeID: number;
  OldName: string;
  NewName: string;
  MarketCode: string;
  CentralizingAgentID: number;

  public constructor(init?: Partial<CorporateActionDto>) {
    Object.assign(this, init);
  }
}
