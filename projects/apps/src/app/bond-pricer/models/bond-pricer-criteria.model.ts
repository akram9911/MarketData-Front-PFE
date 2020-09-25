import { StringMapWithRename } from '@angular/compiler/src/compiler_facade_interface';

export class BondPricingSearchCriteria{
  isin : string;
  pricingDate: string;
  curveType: BondPricerCurveType;

  pricingDateStart: Date;
  pricingDateEnd: Date;

  yieldToMaturity: number;

}

export enum BondPricerCurveType{
  TenorCurve,
  TransactionCurve
}


export const BondPricerCurveTypeMap = new Map<number, string>([
    [BondPricerCurveType.TenorCurve, "Tenor Curve"],
    [BondPricerCurveType.TransactionCurve, "Transaction Curve"],
  ]);
