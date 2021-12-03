import {
  Currency,
  Broker,
  ClearingMode,
  CounterParty,
  Folder,
  User,
  DealStatus,
  DealType,
  InputMode,
} from "../../common/basic.model";

export class Equity {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  EquityDealKPLUSID: number;
  EquityISIN: string;
  Quantity: number;
  Price: number;
  NetBrokerage: number;
  GrossBrokerage: number;
  SettlementDate: Date;
  CurrencyId: number;
  Currency: Currency;
  BrokerId: number;
  Broker: Broker;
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
  DealTypeId: number;
  DealType: DealType;
  InputModeId: number;
  InputMode: InputMode;
  TradeDate: Date;
  LastModification: Date;
  Comment: string;
}


export interface EquityDealDto {
  EquityDealKPLUSID: number;
  DealStatusId: number;
  InputModeId: number;
  EquityISIN: string;
  Quantity: number;
  Price: number;
  NetBrokerage: number;
  GrossBrokerage: number;
  BrokerId: number;
  SettlementDate: Date;
  ClearingModeId: number;
  CurrencyId: number;
  DealTypeId: number;
  TradeDate: Date;
  LastModification: Date;
  CptyId: number;
  FolderId: number;
  UserId: number;
  UserIdLast: number;
  Comment: string;
}
