
export class BondPricingSearchCriteria{
  isin : string;
  pricingDate: Date;
  curveType: BondPricerCurveType;

  pricingDateStart: Date;
  pricingDateEnd: Date;

  yieldToMaturity: number;

}

export enum BondPricerCurveType{
  TenorCurve= 1,
  TransactionCurve
}


export const BondPricerCurveTypeMap = new Map<number, string>([
    [BondPricerCurveType.TenorCurve, "Tenor Curve"],
    [BondPricerCurveType.TransactionCurve, "Transaction Curve"],
  ]);
