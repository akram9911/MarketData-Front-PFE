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
  MarketType,
  MaturityCode,
  QuantityType,
  QuotationType,
  RateType,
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
  QuotationMode,
  DepositaireCentral,
  Indexation
} from "../../common/models/common-models.model";
import {
  ReferenceDate,
  CouponMethod,
  IrregularCoupon,
  CouponResetDaysEnum,
} from "../../common/enums/common-eums.enum";
import { TermSheet } from "../../common/models/termsheet.model";
import { Tenor } from "../../Tenors/models/tenor.model";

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
  TermSheets?: TermSheet[];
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

  MarketTypeID: number;
  MarketType: MarketType;
  MaturityCodeID: number;
  MaturityCode: MaturityCode;
  QuotationTypeID: number;
  QuotationType: QuotationType;
  RateTypeID: number;
  RateType: RateType;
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
  ValidationStatusID: number;
  ValidationStatus: ValidationStatus;
  QuotationModeID: number;
  QuotationMode: QuotationMode;
  IndexationRateID: number;
  IndexationRate : Indexation;
  TenorID : number;
  Tenor : Tenor;

  CusipCode: string;
  Ticker: string;
  Underlying: string;

  Tick: number;
  SettleDays: number;

  CouponPaymentBusB: boolean;
  CouponPrepaidB: boolean;
  PrivatePlacement: boolean;

  StartDate: Date;

  ExDividendBusB:boolean;

  CouponResetBusLagB: boolean;
  CouponResetInArrearB : boolean;
  CouponResetDays: CouponResetDaysEnum;

  DepositaireCentral:DepositaireCentral;
  DepositaireCentralID: number;

  CanValidate:boolean;
  CanPending:boolean;
  CanEdited:boolean;
  CanCanceled:boolean;
  Motif:string;
}
