import { StringMapWithRename } from "@angular/compiler/src/compiler_facade_interface";

export class BondPricingSearchCriteria {
  isin: string;
  pricingDate: string;
  curveType: BondPricerCurveType;

  pricingDateStart: string;
  pricingDateEnd: string;

  yieldToMaturity: number;

  calculateSensi : boolean = true
}

export enum BondPricerCurveType {
  TenorCurve,
  TransactionCurve,
  ZeroCoupon
}

export const BondPricerCurveTypeMap = new Map<number, string>([
  [BondPricerCurveType.TenorCurve, "Tenor Curve"],
  [BondPricerCurveType.TransactionCurve, "Transaction Curve"],
  [BondPricerCurveType.ZeroCoupon, "Zero Coupon Curve"],
]);
