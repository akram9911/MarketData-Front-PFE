import {
  Currency,
  ClearingMode,
  CounterParty,
  Folder,
  User,
  DealStatus,
  InputMode,
} from "../../common/basic.model";

export class FxForward {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  ForwardDealKPLUSID: number;
  SpotRate: number;
  AmountCcy1: number;
  ForwardRate: number;
  Maturity: Date;
  ValueDate: Date;
  CurrencyId1: number;
  Currency1: Currency;
  CurrencyId2: number;
  Currency2: Currency;
  ClearingModeId: number;
  ClearingMode: ClearingMode;
  CptyId: number;
  CounterParty: CounterParty;
  FolderId: number;
  Folder: Folder;
  UserId: number;
  User: User;
  UserIdLast: number;
  LastUser: User;
  DealStatusId: number;
  DealStatus: DealStatus;
  InputModeId: number;
  InputMode: InputMode;
  TradeDate: Date;
  LastModification: Date;
  Comment: string;
}


export interface FxForwardDealDto {
  ForwardDealKPLUSID: number;
  SpotRate: number;
  AmountCcy1: number;
  ForwardRate: number;
  Maturity: Date;
  CurrencyId1: number;
  CurrencyId2: number;
  ValueDate: Date;
  DealStatusId: number;
  InputModeId: number;
  ClearingModeId: number;
  DealTypeId: number;
  TradeDate: Date;
  LastModification: Date;
  CptyId: number;
  FolderId: number;
  UserId: number;
  UserIdLast: number;
  Comment: string;
}
