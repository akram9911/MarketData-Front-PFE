export class Curve {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Tenor: string;
  DiscountFactor: number;
  DiscountFactorToValueDate: number;
  ValueDate: Date;
  MaturityDate: Date;
  Rate: number;
  TradeDate: Date;
}

export class FundingCurve {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  TradeDate: Date;
  MaturityDate: Date;
  Rate: number;

  public constructor(tradeDate?: Date, maturityDate?: Date, rate?: number) {
    this.TradeDate = tradeDate || null;
    this.MaturityDate = maturityDate || null;
    this.Rate = rate || null;
  }
}



/**
 * Funding Curve Model for MAD
 */
export class FundingCurveMAD extends FundingCurve {}

/**
 * Funding Curve Model for EUR
 */
export class FundingCurveEUR extends FundingCurve {
  DiscountFactor: number;

  public constructor(
    discountFactor?: number,
    tradeDate?: Date,
    maturityDate?: Date,
    rate?: number
  ) {
    super(tradeDate, maturityDate, rate);
    this.DiscountFactor = discountFactor || null;
  }
}

/**
 * Funding Curve Model for USD
 */
export class FundingCurveUSD extends FundingCurve {
  DiscountFactor: number;

  public constructor(
    discountFactor?: number,
    tradeDate?: Date,
    maturityDate?: Date,
    rate?: number
  ) {
    super(tradeDate, maturityDate, rate);
    this.DiscountFactor = discountFactor || null;
  }
}

/**
 * Funding Curve Model for GBP
 */
export class FundingCurveGBP extends FundingCurve {
  DiscountFactor: number;

  public constructor(
    discountFactor?: number,
    tradeDate?: Date,
    maturityDate?: Date,
    rate?: number
  ) {
    super(tradeDate, maturityDate, rate);
    this.DiscountFactor = discountFactor || null;
  }
}

/**
 * Funding Curve Model for AED
 */
export class FundingCurveAED extends FundingCurve {
  DiscountFactor: number;

  public constructor(
    discountFactor?: number,
    tradeDate?: Date,
    maturityDate?: Date,
    rate?: number
  ) {
    super(tradeDate, maturityDate, rate);
    this.DiscountFactor = discountFactor || null;
  }
}

/**
 * Funding Curve Model for JPY
 */
export class FundingCurveJPY extends FundingCurve {
  DiscountFactor: number;

  public constructor(
    discountFactor?: number,
    tradeDate?: Date,
    maturityDate?: Date,
    rate?: number
  ) {
    super(tradeDate, maturityDate, rate);
    this.DiscountFactor = discountFactor || null;
  }
}
