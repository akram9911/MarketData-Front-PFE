import { IModel } from "src/app/core/models/model";
import {
  TenorDescription,
  Currency,
  IndexDescription,
} from "../../../components/common/basic.model";

export class Fixing implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Description: string;
  IndexDescriptionID: number;
  IndexDescription: IndexDescription;
  CurrencyID: number;
  Currency: Currency;
  TenorDescriptionID: number;
  TenorDescription: TenorDescription;
  Ric: string;
  PriceHistoryTemplate: boolean;
  EndOfDayTemplate: boolean;
  IntraDayTemplate: boolean;
  IsActive: boolean;
}
