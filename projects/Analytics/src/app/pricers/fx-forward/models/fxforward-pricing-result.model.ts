import { TenorEnum } from "../../swap/models/swap-pricing.model";

export interface FxForwardPricingResult {
  pricingDate: string;
  price: number;
  ccy1DiscountingCurveSensis: Map<TenorEnum, number>;
  ccy2DiscountingCurveSensis: Map<TenorEnum, number>;
  spotSensis: number;
}
