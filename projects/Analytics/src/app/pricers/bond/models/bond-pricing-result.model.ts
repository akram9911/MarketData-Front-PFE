export interface BondPricingResult {
  PricingDate: string;
  Accrued: number;
  Price: number;
  TimeSensitivity: number;
  SlideSensitivity: number;
  PriceBC: number;
  PricingCurve: Map<Date, number>;
  TenorSensitivities: Map<string, number>;
}
export interface Sensitivity {
  Tenor: string;
  Price: number;
}
