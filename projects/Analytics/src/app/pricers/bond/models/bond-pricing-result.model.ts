
export interface BondPricingResult {
	PricingDate: string;
	Accrued: number;
	Price: number;
	TimeSensitivity: number;
	SlideSensitivity: number;
	TenorSensitivities: Map<string, number>;
	PriceBC: number;
	PricingCurve: Map<Date, number>;
}
