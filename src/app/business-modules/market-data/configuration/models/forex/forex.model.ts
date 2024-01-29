import { IModel } from "src/app/core/models/model";
import { Currency, TenorDescription } from "../../../components/common/basic.model";

export class Forex implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Description: string;
  Type: string;
  CurrencyID: number;
  Currency: Currency;
  CurrencyDestID: number;
  CurrencyDest: Currency;
  TenorDescriptionID: number;
  TenorDescription: TenorDescription;
  Ric: string;
  PriceHistoryTemplate: boolean;
  EndOfDayTemplate: boolean;
  IntraDayTemplate: boolean;
  IsActive: boolean;
}
