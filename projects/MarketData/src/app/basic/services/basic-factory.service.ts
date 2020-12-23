import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import {
  CountryService,
  CurrencyService,
  IndexDescriptionService,
  IssuerService,
  TenorDescriptionService,
} from "./basic.service";

export enum BasicTypes {
  Issuer = 1,
  Country,
  Currency,
  IndexDescription,
  TenorDescription,
}

export const BasicTypesMap = new Map<number, string>([
  [BasicTypes.Currency, "Currency"],
  [BasicTypes.Issuer, "Issuer"],
  [BasicTypes.Country, "Country"],
  [BasicTypes.IndexDescription, "IndexDescription"],
  [BasicTypes.TenorDescription, "TenorDescription"],
]);

@Injectable({
  providedIn: "root",
})
export class BasicFactoryService {
  constructor(protected http: HttpClient, protected datePipe: DatePipe) {}

  Get(t: BasicTypes) {
    switch (t) {
      case BasicTypes.Issuer:
        return new IssuerService(this.http, this.datePipe);
      case BasicTypes.Country:
        return new CountryService(this.http, this.datePipe);
      case BasicTypes.Currency:
        return new CurrencyService(this.http, this.datePipe);
      case BasicTypes.IndexDescription:
        return new IndexDescriptionService(this.http, this.datePipe);
      case BasicTypes.TenorDescription:
        return new TenorDescriptionService(this.http, this.datePipe);
      default:
        return null;
    }
  }
}
