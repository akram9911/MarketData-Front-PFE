import { IModel } from "src/app/core/models/model";
import {
  Issuer,
  AccruedDayCount,
  AmortizationFrequency,
  AmortizationMode,
  AssetClass,
  BondSubClass,
  Calendar,
  CentralizingAgent,
  Country,
  CouponFrequency,
  Currency,
  DateRolling,
  DayCount,
  Exchange,
  Form,
  Guarantor,
  MaturityDateRolling,
  Sector,
  Seniority,
  TypeOfPaymentLagDays,
  TypeOfExDvdDays,
  Depositaire,
  InterestType,
  LegalStatus,
  MarketType,
  MaturityCode,
  PriceQuotationMode,
  QuantityType,
  QuotationType,
  RateType,
  ReferenceRateType,
  RiskCategory,
  RoundingMethod,
  YieldFormula,
  DateRollingConvention,
  QuotationNature,
  RateNature,
  RiskSecteur,
  SecteurGestion,
  SecuritySector,
  SocieteGestion,
  ValidationStatus,
} from "../../common/models/common-models.model";
import {
  ReferenceDate,
  CouponMethod,
  IrregularCoupon,
} from "../../common/enums/common-eums.enum";
import { TermSheet } from "../../common/models/termsheet.model";

export class Bond implements IModel {
  AccruedDayCount: AccruedDayCount;
  AmortizationFrequency: AmortizationFrequency;
  AmortizationMode: AmortizationMode;
  AssetClass: AssetClass;
  BondSubClass: BondSubClass;
  Calendar: Calendar;
  CentralizingAgent: CentralizingAgent;
  Country: Country;
  CouponFrequency: CouponFrequency;
  Currency: Currency;
  DateRolling: DateRolling;
  DayCount: DayCount;
  Exchange: Exchange;
  Form: Form;
  Guarantor: Guarantor;
  Issuer: Issuer;
  MaturityDateRolling: MaturityDateRolling;
  Sector: Sector;
  Seniority: Seniority;
  TermSheet?: TermSheet;
  TypeOfExDvdDays?: TypeOfExDvdDays;
  TypeOfPaymentLagDays?: TypeOfPaymentLagDays;
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Isin: string;
  Name: string;
  FpctActif?: boolean;
  CurrencyID: number;
  SectorID: number;
  BondSubClassID: number;
  AssetClassID: number;
  FormID: number;
  Quotation: boolean;
  ExchangeID: number;
  Guaranty: boolean;
  Collateral?: boolean;
  IssuerID: number;
  CentralizingAgentID: number;
  GuarantorID: number;
  SeniorityID: number;
  IssueDate: Date;
  MaturityDate: Date;
  FaceValue: number;
  SpreadAtIssueDate: number;
  IssuedQuantity: number;
  IssuedAmmount: number;
  AmortizationRounding: number;
  CouponRounding: number;
  PriceRounding: number;
  PaymentLag: number;
  HasExDividend: boolean;
  NumberExDvdDays: number;
  DayCountID: number;
  DateRollingID: number;
  CalendarID: number;
  AmortizationModeID: number;
  AmortizationFrequencyID: number;
  CouponFrequencyID: number;
  TypeOfPaymentLagDaysID?: any;
  TypeOfExDvdDaysID?: any;
  IsFloating: boolean;
  CouponRate: number;
  IsPerpetual: boolean;
  IsCallable: boolean;
  IsPuttable: boolean;
  IsConvertible: boolean;
  IsValid: boolean;
  CountryID: number;
  IssuePrice: number;
  MaturityDateRollingID: number;
  ReferenceDate: ReferenceDate;
  InterestAdjustment: boolean;
  IrregularCoupon: IrregularCoupon;
  AccruedDayCountID: number;
  AccruedRounding: number;
  CouponMethod: CouponMethod;
  IsDematerialized: boolean;
  FirstRedemptionDate: Date;
  InterestStartDate: Date;
  DataSourceType: string;

  //New Fields
  DepositaireID: number;
  Depositaire: Depositaire;
  IsTaxExemption: boolean;
  IsDiscounted: boolean;
  FaceValueDate: Date;
  SettlementDate: Date;
  DelistingDate: Date;
  CurrentFaceValue: number;
  IssueYield: number;
  CapitalizationRouding: number;
  YieldRounding: number;
  NominalDecimalCount: number;
  DecimalCount: number;
  RedemptionPrice: Number;
  RiskPremium: number;
  LongName: string;
  PairRedemption: string;
  LastCouponDate: Date;
  DateReglement: Date;
  IsSubordonne: boolean;
  IsDelisted: boolean;
  IsIndex: boolean;

  InterestTypeID: number;
  InterestType: InterestType;
  LegalStatusID: number;
  LegalStatus: LegalStatus;
  MarketTypeID: number;
  MarketType: MarketType;
  MaturityCodeID: number;
  MaturityCode: MaturityCode;
  PriceQuotationModeID: number;
  PriceQuotationMode: PriceQuotationMode;
  QuotationTypeID: number;
  QuotationType: QuotationType;
  RateTypeID: number;
  RateType: RateType;
  ReferenceRateTypeID: number;
  ReferenceRateType: ReferenceRateType;
  CouponRateRoundingMethodID: number;
  CouponRateRoundingMethod: RoundingMethod;
  CapitalizationRoundingMethodID: number;
  CapitalizationRoundingMethod: RoundingMethod;
  YieldRoundingMethodID: number;
  YieldRoundingMethod: RoundingMethod;
  PriceRoundingMethodID: number;
  PriceRoundingMethod: RoundingMethod;
  AmortizationRoundingMethodID: number;
  AmortizationRoundingMethod: RoundingMethod;
  RiskCategoryID: number;
  RiskCategory: RiskCategory;
  YieldFormulaID: number;
  YieldFormula: YieldFormula;
  QuantityTypeID: number;
  QuantityType: QuantityType;

  ValidationStatusID: number;
  ValidationStatus: ValidationStatus;
  SocieteGestionID: number;
  SocieteGestion: SocieteGestion;
  SecuritySectorID: number;
  SecuritySector: SecuritySector;
  RateNatureID: number;
  RateNature: RateNature;
  DateRollingConventionID: number;
  DateRollingConvention: DateRollingConvention;
  SecteurGestionID: number;
  SecteurGestion: SecteurGestion;
  QuotationNatureID: number;
  QuotationNature: QuotationNature;
  RiskSecteurID: number;
  RiskSecteur: RiskSecteur;

  CusipCode: string;
  Ticker: string;
  Underlying: string;

  Tick: number;
  SettleDays: number;

  CouponPaymentBusB: boolean;
  CouponPrepaidB: boolean;
  PrivatePlacement: boolean;

  StartDate: Date;

}
