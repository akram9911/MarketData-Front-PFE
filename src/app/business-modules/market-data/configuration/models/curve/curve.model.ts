import { IModel } from "src/app/core/models/model";
import {
  TenorDescription,
  Issuer,
  Country,
  Currency,
} from "../../../components/common/basic.model";
import {
  InternalCurveType,
  CurveType,
  InternalCurveTypeMap,
} from "../../../components/common/enums.enum";

export class Curve implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  ChainRic: string;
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

  get Description() {
    switch (this.InternalCurveType) {
      case InternalCurveTypeMap.get(InternalCurveType.SwapCurve):
        return this.Currency.ShortName + " " + this.TenorDescription.ShortName;
      case InternalCurveTypeMap.get(InternalCurveType.BondCurve):
        return this.Issuer.ShortName + " " + this.Country.ShortName;
      case InternalCurveTypeMap.get(InternalCurveType.CurrencyBasisCurve):
        return (
          this.Currency.ShortName +
          " " +
          this.CurrencyDest.ShortName +
          " " +
          this.TenorDescription.ShortName
        );
      default:
        return "X";
    }
  }

  constructor(model: any) {
    Object.assign(this, model);
  }
}
