import {
  Currency,
  ClearingMode,
  CounterParty,
  Folder,
  User,
  DealStatus,
  InputMode,
} from "../../common/basic.model";

export class FxSpot {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  SpotDealKPLUSID: number;
  SpotRate: number;
  AmountCcy1: number;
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
  UserIdLast: number;
  LastUser: User;
  UserId: number;
  User: User;
  DealStatusId: number;
  DealStatus: DealStatus;
  InputModeId: number;
  InputMode: InputMode;
  TradeDate: Date;
  LastModification: Date;
  Comment: string;
}

export interface FxSpotDealDto {
  SpotDealKPLUSID: number;
  SpotRate: number;
  AmountCcy1: number;
  CurrencyId1: number;
  CurrencyId2: number;
  ValueDate: Date;
  ClearingModeId: number;
  DealStatusId: number;
  InputModeId: number;
  DealTypeId: number;
  TradeDate: Date;
  LastModification: Date;
  CptyId: number;
  FolderId: number;
  UserId: number;
  UserIdLast: number;
  Comment: string;
}
