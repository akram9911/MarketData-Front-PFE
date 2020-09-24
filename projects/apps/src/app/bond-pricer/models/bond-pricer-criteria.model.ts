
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
