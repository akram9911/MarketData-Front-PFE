import { LegPricing, TenorEnum } from "../../swap/models/swap-pricing.model";

export interface CCSNotionalExchangeResults {
  NPVs: any[];
  PaymentDates: any[];
  DiscountFactors: any[];
  ResetAdjs: any[];
  NotionalExchanges: any[];
  Notionals: any[];
}

export interface CCSLegResults {
  DiscountingCurve: string;
  ProjectionCurve: string;
  PricingDate: Date;
  Price: number;
  Currency: string;
  CCSNotionalExchangeResults: CCSNotionalExchangeResults;
  NPVs: any[];
  PeriodStarts: Date[];
  PeriodEnds: Date[];
  PaymentDates: Date[];
  FixStarts: any[];
  FixEnds: any[];
  Notionals: number[];
  Spots: number[];
  Forwards: any[];
  DiscountFactors: number[];
  ValuationAdjs: number[];
  ResetAdjs: any[];
  NotionalAdjs: any[];
  YearFractions: any[];
  Rates: any[];
  MultiplicativeMargins: number[];
  AdditiveMargins: number[];
  CashFlows: number[];
  NPVCashFlows: number[];
  NotionalResets: number[];
  NPVNotionalResets: number[];
  DiscountingCurveSensis: Map<TenorEnum, number>;
  ProjectionCurveSensis: Map<TenorEnum, number>;
  SpotSensis: number;
  DiscountingPricingCurve: Map<TenorEnum, number>;
  ProjectionPricingCurve: Map<TenorEnum, number>;


  mergedArrays: any[];
}

export interface CCSPricingResult {
  PricingDate: Date;
  Price: number;
  FirstLegResult: LegPricing;
  SecondLegResults: LegPricing;
}
