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
