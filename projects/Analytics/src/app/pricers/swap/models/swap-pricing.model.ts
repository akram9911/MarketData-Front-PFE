export interface LegPricingResults {
  PricingDate: Date;
  Price: number;
  Currency: string;
  NPVs: number[];
  PeriodStarts: Date[];
  PeriodEnds: Date[];
  PaymentDates: Date[];
  CashFlows: number[];
  DiscountFactors: number[];
  Rates: number[];
  FixStarts: Date[];
  FixEnds: Date[];
  Notionals: number[];
  DiscountingCurveSensis: [{ key: TenorEnum; value: number }];
  SpotSensis: number;
  mergedArrays: any[];
}

export interface LegPricing {
  DiscountingCurve: string;
  ProjectionCurve: string;
  PricingDate: Date;
  Price: number;
  Currency: string;
  NPVs: number[];
  PeriodStarts: Date[];
  PeriodEnds: Date[];
  PaymentDates: Date[];
  CashFlows: number[];
  DiscountFactors: number[];
  Rates: number[];
  Spreads: number[];
  FixStarts: Date[];
  FixEnds: Date[];
  Notionals: number[];
  DiscountingCurveSensis: Map<TenorEnum, number>;
  ProjectionCurveSensis: Map<TenorEnum, number>;
  DiscountingPricingCurve: Map<TenorEnum, number>;
  ProjectionPricingCurve: Map<TenorEnum, number>;

  mergedArrays: any[];
}

export interface SwapPricingResults {
  PricingDate: Date;
  Price: number;
  FirstLegResult: LegPricing;
  SecondLegResults: LegPricing;
}

export enum TenorEnum {
  _OIS = 0,
  _ON = 1,
  _TN = 2,
  _SN = 3,
  _SW = 4,
  _1W = 7,
  _1M = 8,
  _2M = 9,
  _13W = 91,
  _3M = 92,
  _4M = 93,
  _5M = 94,
  _26W = 182,
  _6M = 183,
  _7M = 184,
  _8M = 185,
  _9M = 186,
  _10M = 187,
  _11M = 188,
  _52W = 364,
  _1Y = 365,
  _1Y3M = 366,
  _1Y6M = 367,
  _1Y9M = 368,
  _2Y = 369,
  _2Y3M = 370,
  _2Y6M = 371,
  _2Y9M = 372,
  _3Y = 373,
  _3Y3M = 374,
  _3Y6M = 375,
  _3Y9M = 376,
  _4Y = 377,
  _4Y3M = 378,
  _4Y6M = 379,
  _4Y9M = 380,
  _5Y = 381,
  _5Y3M = 382,
  _5Y6M = 383,
  _5Y9M = 384,
  _6Y = 385,
  _6Y3M = 386,
  _6Y6M = 387,
  _6Y9M = 388,
  _7Y = 389,
  _7Y3M = 390,
  _7Y6M = 391,
  _7Y9M = 392,
  _8Y = 393,
  _8Y3M = 394,
  _8Y6M = 395,
  _8Y9M = 396,
  _9Y = 397,
  _9Y3M = 398,
  _9Y6M = 399,
  _9Y9M = 400,
  _10Y = 401,
  _11Y = 402,
  _12Y = 403,
  _13Y = 404,
  _14Y = 405,
  _15Y = 406,
  _16Y = 407,
  _17Y = 408,
  _18Y = 409,
  _19Y = 410,
  _20Y = 411,
  _25Y = 412,
  _30Y = 413,
  _35Y = 414,
  _40Y = 415,
  _45Y = 416,
  _50Y = 417,
  _60Y = 418,
  _70Y = 419,
  Undefined = 999,
}
