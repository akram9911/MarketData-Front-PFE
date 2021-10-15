import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import {
  BrokerService,
  ClearingModeService,
  CorrespondantService,
  CounterPartyService,
  CurrenciesService,
  DealStatusService,
  DealTypeService,
  FloatingRateService,
  FolderService,
  InputModeService,
  LegTypeService,
  PurposeService,
  SellerService,
  UserService,
} from "../../common/basic.service";
import { EnvService } from "src/app/core/services/settings/env.service";

export enum BasicTypes {
  ClearingMode,
  CounterParty,
  LegType,
  Folder,
  FloatingRate,
  User,
  Currency,
  Seller,
  Purpose,
  Correspondant,
  DealStatus,
  DealType,
  InputMode,
  Broker,
}

export const BasicTypesMap = new Map<number, string>([
  [BasicTypes.ClearingMode, "ClearingMode"],
  [BasicTypes.CounterParty, "CounterParty"],
  [BasicTypes.LegType, "LegType"],
  [BasicTypes.Folder, "Folder"],
  [BasicTypes.FloatingRate, "FloatingRate"],
  [BasicTypes.User, "User"],
  [BasicTypes.Currency, "Currency"],
  [BasicTypes.Seller, "Seller"],
  [BasicTypes.Purpose, "Purpose"],
  [BasicTypes.Correspondant, "Correspondant"],
  [BasicTypes.DealStatus, "DealStatus"],
  [BasicTypes.DealType, "DealType"],
  [BasicTypes.InputMode, "InputMode"],
  [BasicTypes.Broker, "Broker"],
]);

@Injectable({
  providedIn: "root",
})
export class BasicFactoryService {
  constructor(
    protected env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {}

  Get(t: BasicTypes) {
    switch (t) {
      case BasicTypes.ClearingMode:
        return new ClearingModeService(this.env, this.http, this.datePipe);
      case BasicTypes.Broker:
        return new BrokerService(this.env, this.http, this.datePipe);
      case BasicTypes.Correspondant:
        return new CorrespondantService(this.env, this.http, this.datePipe);
      case BasicTypes.CounterParty:
        return new CounterPartyService(this.env, this.http, this.datePipe);
      case BasicTypes.Currency:
        return new CurrenciesService(this.env, this.http, this.datePipe);
      case BasicTypes.DealStatus:
        return new DealStatusService(this.env, this.http, this.datePipe);
      case BasicTypes.DealType:
        return new DealTypeService(this.env, this.http, this.datePipe);
      case BasicTypes.FloatingRate:
        return new FloatingRateService(this.env, this.http, this.datePipe);
      case BasicTypes.Folder:
        return new FolderService(this.env, this.http, this.datePipe);
      case BasicTypes.InputMode:
        return new InputModeService(this.env, this.http, this.datePipe);
      case BasicTypes.LegType:
        return new LegTypeService(this.env, this.http, this.datePipe);
      case BasicTypes.Purpose:
        return new PurposeService(this.env, this.http, this.datePipe);
      case BasicTypes.Seller:
        return new SellerService(this.env, this.http, this.datePipe);
      case BasicTypes.User:
        return new UserService(this.env, this.http, this.datePipe);
      default:
        return null;
    }
  }
}
