import {
  ReferenceDate,
  IrregularCoupon,
  CouponMethod,
} from "../../common/enums/common-eums.enum";
import { Bond } from "./bond.model";
import { DefaultValuesService } from "../../configuration/default-values/services/default-values.service";
import { IModel } from "src/app/core/models/model";

export class BondDto implements IModel {
  // General Step
  Isin: string = null;
  AssetClassID: number = null;
  BondSubClassID: number = null;
  FpctActif: string = null;
  Name: string = null;
  IssuerID: number = null;
  CurrencyID: number = null;
  SectorID: number = null;
  FormID: number = null;
  Quotation: boolean = null;
  ExchangeID: number = null;
  SeniorityID: number = null;
  Guaranty: boolean = null;
  GuarantorID: number = null;
  Collateral: string = null;
  CentralizingAgentID: number = null;
  IsDematerialized: boolean = null;

  // Emisison Step
  IssueDate: string;
  MaturityDate: string;
  IsPerpetual: boolean = null;
  FaceValue: number = null;
  IssuedAmmount: number = null;
  IssuedQuantity: number = null;
  SpreadAtIssueDate: number = null;
  IssuePrice: number = null;
  CountryID: number = null;

  // Coupon Step
  CouponFrequencyID: number = null;
  CouponRate: number = null;
  IsFloating: boolean = null;
  InterestAdjustment: boolean = null;
  ReferenceDate: string = null; // Enum
  IrregularCoupon: string = null; // Enum
  InterestStartDate: string;
  CouponMethod: string = null; // Enum
  AmortizationModeID: number = null;
  AmortizationFrequencyID: number = null;
  FirstRedemptionDate: string;

  // Conventions Step
  CalendarID: number = null;
  MaturityDateRollingID: number = null;
  DayCountID: number = null;
  DateRollingID: number = null;
  AccruedDayCountID: number = null;
  CouponRounding: number = null;
  AccruedRounding: number = null;
  AmortizationRounding: number = null;
  PriceRounding: number = null;
  HasExDividend: boolean = null;
  NumberExDvdDays: number = null;
  TypeOfExDvdDaysID: number = null;
  PaymentLag: number = null;
  TypeOfPaymentLagDaysID: number = null;

  // Optionnalité Step
  IsCallable: boolean = null;
  IsPuttable: boolean = null;

  // Convetibilité Step
  IsConvertible: boolean = null;
  IsValid = false;

  //new fields
  DepositaireID: number = null;
  IsTaxExemption: boolean = false;
  IsDiscounted: boolean = false;
  FaceValueDate: string = null;
  SettlementDate: string = null;
  DelistingDate: string = null;
  CurrentFaceValue: number = null;
  IssueYield: number = null;
  CapitalizationRouding: number = null;
  YieldRounding: number = null;
  NominalDecimalCount: number = null;
  DecimalCount: number = null;
  RedemptionPrice: number = null;
  RiskPremium: number = null;
  LongName: string = "";
  PairRedemption: string = "";
  LastCouponDate: string = null;
  DateReglement: string = null;
  IsSubordonne: boolean = false;
  IsDelisted: boolean = false;
  IsIndex: boolean = false;
  InterestTypeID: number = null;
  LegalStatusID: number = null;
  MarketTypeID: number = null;
  MaturityCodeID: number = null;
  PriceQuotationModeID: number = null;
  QuotationTypeID: number = null;
  RateTypeID: number = null;
  ReferenceRateTypeID: number = null;
  CouponRateRoundingMethodID: number = null;
  CapitalizationRoundingMethodID: number = null;
  YieldRoundingMethodID: number = null;
  PriceRoundingMethodID: number = null;
  AmortizationRoundingMethodID: number = null;
  RiskCategoryID: number = null;
  YieldFormulaID: number = null;
  QuantityTypeID: number = null;

  ValidationStatusID = null;
  SocieteGestionID = null;
  SecuritySectorID = null;
  RateNatureID = null;
  DateRollingConventionID = null;
  SecteurGestionID = null;
  QuotationNatureID = null;
  RiskSecteurID = null;

  CusipCode: string = "";
  Ticker: string = "";
  Tick: number = null;
  CouponPaymentBusB: boolean;
  CouponPrepaidB: boolean;
  StartDate: string;
  SettleDays: number = null;
  Underlying: string = "";
  PrivatePlacement: boolean;

  public constructor(init?: Partial<BondDto | Bond>) {
    Object.assign(this, init);
  }
}

export const BondDtoDefaultValues = new Map<string, any>([
  ["Isin", ""],
  ["AssetClassID", "OBLIGATION"],
  ["BondSubClassID", "OBLIG_BDT"],
  ["FpctActif", ""],
  ["Name", ""],
  ["IssuerID", "TRESOR MAROCAIN"],
  ["CurrencyID", "MAD"],
  ["SectorID", "SOUVERAIN"],
  ["FormID", "AU PORTEUR"],
  ["Quotation", ""],
  ["ExchangeID", "--"],
  ["SeniorityID", "SENIOR"],
  ["Guaranty", ""],
  ["GuarantorID", "--"],
  ["Collateral", ""],
  ["CentralizingAgentID", "--"],
  ["IsDematerialized", ""],
  ["IssueDate", ""],
  ["MaturityDate", ""],
  ["IsPerpetual", ""],
  ["FaceValue", 100000],
  ["IssuedAmmount", 0],
  ["IssuedQuantity", 0],
  ["SpreadAtIssueDate", 0],
  ["IssuePrice", 0],
  ["CountryID", "MO"],
  ["CouponFrequencyID", "ANNUEL"],
  ["CouponRate", 0],
  ["IsFloating", ""],
  ["InterestAdjustment", ""],
  ["ReferenceDate", ReferenceDate.MaturityDate],
  ["IrregularCoupon", IrregularCoupon.Long],
  ["InterestStartDate", ""],
  ["CouponMethod", CouponMethod.BondMethod],
  ["AmortizationModeID", "INFINE"],
  ["AmortizationFrequencyID", "INFINE"],
  ["FirstRedemptionDate", ""],
  ["CalendarID", ""],
  ["MaturityDateRollingID", "NON_AJUSTE"],
  ["DayCountID", "ACT_ACT"],
  ["DateRollingID", "NON_AJUSTE"],
  ["AccruedDayCountID", "ACT_ACT"],
  ["CouponRounding", 9],
  ["AccruedRounding", 9],
  ["AmortizationRounding", 9],
  ["PriceRounding", 9],
  ["HasExDividend", ""],
  ["NumberExDvdDays", 0],
  ["TypeOfExDvdDaysID", ""],
  ["PaymentLag", 0],
  ["TypeOfPaymentLagDaysID", ""],
]);
