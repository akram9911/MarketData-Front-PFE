import {
  Country,
  Currency,
  Issuer,
  TenorDescription,
} from "../../../components/common/basic.model";

export interface CurveConfigRic {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  ChainRic: string;
  Name : string;
  InternalCurveType: string;
  Type: string;
  PriceHistoryTemplate: boolean;
  EndOfDayTemplate: boolean;
  IntraDayTemplate: boolean;
  IsActive: boolean;
  CurrencyID: number;
  Currency: Currency;
  CurrencyDestID: number;
  CurrencyDest: Currency;
  TenorDescriptionID: number;
  TenorDescription: TenorDescription;
  IssuerID: number;
  Issuer: Issuer;
  CountryID: number;
  Country: Country;
}
