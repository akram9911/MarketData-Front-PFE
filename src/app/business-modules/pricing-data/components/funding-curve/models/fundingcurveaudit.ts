import { IModelAudit } from "src/app/core/models/model-audit";
import { AuditOperations } from "src/app/core/models/enums/audit-operations.enum";

export class FundingCurveAudit implements IModelAudit {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  CreatedDate: Date;
  AuditOperation: AuditOperations;
  UserName: string;
  TradeDate: Date;
  MaturityDate: Date;
  Rate: number;

  public constructor(tradeDate: Date, maturityDate: Date, rate: number) {
    this.TradeDate = tradeDate;
    this.MaturityDate = maturityDate;
    this.Rate = rate;
  }

  AuditID() {}
}

/**
 * Funding Curve Audit Model for MAD
 */
export class FundingCurveAuditMAD extends FundingCurveAudit {
  FundingCurveMADAuditID: number;
}

/**
 * Funding Curve Audit Model for EUR
 */
export class FundingCurveAuditEUR extends FundingCurveAudit {
  FundingCurveEURAuditID: number;
  DiscountFactor: number;

  public constructor(
    discountFactor: number,
    tradeDate: Date,
    maturityDate: Date,
    rate: number
  ) {
    super(tradeDate, maturityDate, rate);
    this.DiscountFactor = discountFactor;
  }
}

/**
 * Funding Curve Audit Model for USD
 */
export class FundingCurveAuditUSD extends FundingCurveAudit {
  FundingCurveUSDAuditID: number;
  DiscountFactor: number;

  public constructor(
    discountFactor: number,
    tradeDate: Date,
    maturityDate: Date,
    rate: number
  ) {
    super(tradeDate, maturityDate, rate);
    this.DiscountFactor = discountFactor;
  }
}

/**
 * Funding Curve Audit Model for GBP
 */
export class FundingCurveAuditGBP extends FundingCurveAudit {
  FundingCurveGBPAuditID: number;
  DiscountFactor: number;

  public constructor(
    discountFactor: number,
    tradeDate: Date,
    maturityDate: Date,
    rate: number
  ) {
    super(tradeDate, maturityDate, rate);
    this.DiscountFactor = discountFactor;
  }
}

/**
 * Funding Curve Audit Model for AED
 */
export class FundingCurveAuditAED extends FundingCurveAudit {
  FundingCurveAEDAuditID: number;
  DiscountFactor: number;

  public constructor(
    discountFactor: number,
    tradeDate: Date,
    maturityDate: Date,
    rate: number
  ) {
    super(tradeDate, maturityDate, rate);
    this.DiscountFactor = discountFactor;
  }
}

/**
 * Funding Curve Audit Model for JPY
 */
export class FundingCurveAuditJPY extends FundingCurveAudit {
  FundingCurveJPYAuditID: number;
  DiscountFactor: number;

  public constructor(
    discountFactor: number,
    tradeDate: Date,
    maturityDate: Date,
    rate: number
  ) {
    super(tradeDate, maturityDate, rate);
    this.DiscountFactor = discountFactor;
  }
}
