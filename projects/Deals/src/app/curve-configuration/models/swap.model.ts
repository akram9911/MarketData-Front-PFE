import { Currency } from "../../common/basic.model";
import { SwapDeal } from "../../swaps/models/swap.model";
import { Curve, Leg, PricingCurveType, Tenor } from "./enum";

export class SwapDealCurveType {
  ID : number
  RowVersion: number;
  CreatedOn: Date;
  ValidationDate: Date;
  SwapDealId: number;
  SwapDeal: SwapDeal;
  Curve: Curve;
  Leg: Leg;
  CurrencyId: number;
  Currency: Currency;
  Tenor: Tenor;
  CurveType: PricingCurveType;
  Name: string;
  Validate: boolean;
}

