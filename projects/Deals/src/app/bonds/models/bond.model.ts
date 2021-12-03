import { IModel } from "src/app/core/models/model";
import {
  ClearingMode,
  CounterParty,
  Folder,
  Seller,
  Purpose,
  Correspondant,
  DealStatus,
  DealType,
  InputMode,
  User,
  Currency,
  Broker,
} from "../../common/basic.model";

export class Bond implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  BondDealKPLUSID: number;
  BondISIN: string;
  Quantity: number;
  Price: number;
  Yield: number;
  ValueDate: Date;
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
  CurrencyId: number;
  Currency: Currency;
  SellerId: number;
  BrokerId: number;
  Broker: Broker;
  Seller: Seller;
  PurposeId: number;
  Purpose: Purpose;
  CorrespondantId: number;
  Correspondant: Correspondant;
  DealStatusId: number;
  DealStatus: DealStatus;
  DealTypeId: number;
  DealType: DealType;
  InputModeId: number;
  InputMode: InputMode;
  TradeDate: Date;
  LastModification: Date;
  Comment: string;
}

export class BondDealDto {
  BondDealKPLUSID: number;
  DealStatusId: number;
  InputModeId: number;
  BondISIN: string;
  Quantity: number;
  Yield: number;
  Price: number;
  CorrespondantId: number;
  CurrencyId: number;
  PurposeId: number;
  SellerId: number;
  ValueDate: Date;
  ClearingModeId: number;
  BrokerId: number;
  DealTypeId: number;
  TradeDate: Date;
  LastModification: Date;
  CptyId: number;
  FolderId: number;
  UserId: number;
  UserIdLast: number;
  Comment: string;
}
