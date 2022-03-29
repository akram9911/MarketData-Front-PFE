import { TenorEnum } from "../../swap/models/swap-pricing.model";

export interface FxForwardPricingResult {
  PricingDate: string;
  Price: number;
  Ccy1DiscountingCurve: string;
  Ccy2DiscountingCurve: string;
  Ccy1DiscountingCurveSensis: Map<TenorEnum, number>;
  Ccy2DiscountingCurveSensis: Map<TenorEnum, number>;
  Ccy1DiscountingPricingCurve: Map<TenorEnum, number>;
  Ccy2DiscountingPricingCurve: Map<TenorEnum, number>;
  SpotSensis: number;
  Spot_ccy1_ccy2: number;
}
