import { Currency } from "../../components/common/enums/currency.enum";
import { Tenor } from "../../tenor/models/tenor.model";
import { Issuer } from "./issuer.model";

export class IssuerSpread {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  IssuerID: number;
  Issuer: Issuer;
  TenorID: number;
  Tenor: Tenor;
  Currency: Currency;
  Spread: number;
}
