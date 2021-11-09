import {
  User,
  Folder,
  CounterParty,
  Currency,
  DealStatus,
  DealType,
  InputMode,
} from "../../common/basic.model";

export class IamDeal {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  IamDealKPLUSId: number;
  TradeDate: Date;
  Amount: number;
  ValueDate: Date;
  MaturityDate: Date;
  Basis: string;
  RateType: string;
  FixedRate: number;
  InterestCalcMethod: string;
  GrossAmount: number;
  ValueRate: number;
  CostOfCarry: number;
  CouponsCumul: number;
  LastModification: Date;
  UserId: number;
  User: User;
  UserIdLast: number;
  LastUser: User;
  FolderId: number;
  Folder: Folder;
  CounterPartyId: number;
  CounterParty: CounterParty;
  CurrencyId: number;
  Currency: Currency;
  DealStatusId: number;
  DealStatus: DealStatus;
  DealTypeId: number;
  DealType: DealType;
  InputModeId: number;
  InputMode: InputMode;
}


export class IamDealDto {
  IamDealKPLUSId: number;
  Amount: number;
  Basis: string;
  RateType: string;
  FixedRate: number;
  InterestCalcMethod: string;
  GrossAmount: number;
  ValueRate: number;
  CostOfCarry: number;
  CouponsCumul: number;

  TradeDate: Date;
  ValueDate: Date;
  MaturityDate: Date;


  LastModification: Date;
  UserIdLast: number;
  UserId: number;
  FolderId: number;
  CounterPartyId: number;
  CurrencyId: number;
  DealStatusId: number;
  DealTypeId: number;
  InputModeId: number;
}
