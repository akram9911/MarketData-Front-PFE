export class BondPricing {
  Price: number;
  Sensitivities: Sensitivity[] = [];
  Accrued: number;
  Time: number;
  PriceBC: number;
  PricingCurve: any;
}

export class Sensitivity {
  Tenor: string;
  Price: number;
}
