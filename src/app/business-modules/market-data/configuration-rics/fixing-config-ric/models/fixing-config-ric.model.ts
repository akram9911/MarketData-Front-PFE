import {
  Currency,
  IndexDescription,
  TenorDescription,
} from "../../../components/common/basic.model";

export interface FixingConfigRic {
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
  SourceApi: string;
}
