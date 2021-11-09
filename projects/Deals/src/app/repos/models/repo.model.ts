import {
  User,
  Folder,
  CounterParty,
  Currency,
  DealStatus,
  DealType,
  InputMode,
} from "../../common/basic.model";

export class RepoDeal {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  RepoDealKPLUSId: number;
  TradeDate: Date;
  GlobalAmount: number;
  ValueDate: Date;
  MaturityDate: Date;
  Basis: string;
  Indexation: string;
  FixedRate: number;
  ForwardAmount: number;
  BondISIN: string;
  StartDate: Date;
  EndDate: Date;
  Accrued: number;
  Yield: number;
  FaceAmount: number;
  Quantity: number;
  GrossAmount: number;
  Haircut: number;
  Price: number;
  ForwardPrice: number;
  ForwardYield: number;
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


export class RepoDealDto {
  RepoDealKPLUSId: number;
  BondISIN: string;

  GlobalAmount: number;
  Basis: string;
  Indexation: string;
  FixedRate: number;
  ForwardAmount: number;

  TradeDate: Date;
  ValueDate: Date;
  MaturityDate: Date;

  StartDate: Date;
  EndDate: Date;

  Accrued: number;
  Yield: number;
  FaceAmount: number;
  Quantity: number;
  GrossAmount: number;
  Haircut: number;
  Price: number;
  ForwardPrice: number;
  ForwardYield: number;

  UserIdLast: number;
  UserId: number;
  FolderId: number;
  CounterPartyId: number;
  CurrencyId: number;
  DealStatusId: number;
  DealTypeId: number;
  InputModeId: number;
}
