import { Currency, TenorDescription } from "../../../common/basic.model";

export interface ForexConfigRic {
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
  SourceApi: string;
  RateFactor: string;
}
