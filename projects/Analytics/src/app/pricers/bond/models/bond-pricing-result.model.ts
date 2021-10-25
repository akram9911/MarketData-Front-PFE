
export interface BondPricingResult {
	PricingDate: string;
	Accrued: number;
	Price: number;
	TimeSensitivity: number;
	SlideSensitivity: number;
	Sensitivities: Sensitivity[];
	PriceBC: number;
	PricingCurve: Map<Date, number>;
}

export interface Sensitivity {
  Tenor : string;
  Price: number ;
}
