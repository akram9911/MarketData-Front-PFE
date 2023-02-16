import { BasicModel, BasicModelAudit } from "./basic-model.model";

/**
 * Entities (Agents & Tiers)
 */
export class Issuer extends BasicModel {
  Code: string;
  SectorID: number;
  Sector: Sector;
  EconomicAgentID: number;
  EconomicAgent: EconomicAgent;
}
export class IssuerAudit extends BasicModelAudit {
  IssuerAuditID: number;
  Code: string;
  SectorID: number;
  EconomicAgentID: number;
}
export class Guarantor extends BasicModel {}
export class GuarantorAudit extends BasicModelAudit {
  GuarantorAuditID: number;
}
export class CentralizingAgent extends BasicModel {}
export class CentralizingAgentAudit extends BasicModelAudit {
  CentralizingAgentAuditID: number;
}
export class EconomicAgent extends BasicModel {}
export class EconomicAgentAudit extends BasicModelAudit {
  EconomicAgentAuditID: number;
}

// AmortizationMode
export class AmortizationMode extends BasicModel {}
export class AmortizationModeAudit extends BasicModelAudit {
  AmortizationModeAuditID: number;
}
// AmortizationFrequency
export class AmortizationFrequency extends BasicModel {}
export class AmortizationFrequencyAudit extends BasicModelAudit {
  AmortizationFrequencyAuditID: number;
}
// AssetClass
export class AssetClass extends BasicModel {}
export class AssetClassAudit extends BasicModelAudit {
  AssetClassAuditID: number;
}
// BondSubClass
export class BondSubClass extends BasicModel {}
export class BondSubClassAudit extends BasicModelAudit {
  BondSubClassAuditID: number;
}
// Calendar
export class Calendar extends BasicModel {}
export class CalendarAudit extends BasicModelAudit {
  CalendarAuditID: number;
}
// Country
export class Country extends BasicModel {}
export class CountryAudit extends BasicModelAudit {
  CountryAuditID: number;
}
// CouponFrequency
export class CouponFrequency extends BasicModel {}
export class CouponFrequencyAudit extends BasicModelAudit {
  CouponFrequencyAuditID: number;
}
// Currency
export class Currency extends BasicModel {}
export class CurrencyAudit extends BasicModelAudit {
  CurrencyAuditID: number;
}
// DateRolling
export class DateRolling extends BasicModel {}
export class DateRollingAudit extends BasicModelAudit {
  DateRollingAuditID: number;
}
// DayCount
export class DayCount extends BasicModel {}
export class DayCountAudit extends BasicModelAudit {
  DayCountAuditID: number;
}
// Exchange
export class Exchange extends BasicModel {}
export class ExchangeAudit extends BasicModelAudit {
  ExchangeAuditID: number;
}
// Form
export class Form extends BasicModel {}
export class FormAudit extends BasicModelAudit {
  FormAuditID: number;
}
// MaturityDateRolling
export class MaturityDateRolling extends BasicModel {}
export class MaturityDateRollingAudit extends BasicModelAudit {
  MaturityDateRollingAuditID: number;
}
// Sector
export class Sector extends BasicModel {}
export class SectorAudit extends BasicModelAudit {
  SectorAuditID: number;
}
// Seniority
export class Seniority extends BasicModel {}
export class SeniorityAudit extends BasicModelAudit {
  SeniorityAuditID: number;
}
// AccruedDayCount
export class AccruedDayCount extends BasicModel {}
export class AccruedDayCountAudit extends BasicModelAudit {
  AccruedDayCountAuditID: number;
}
// TypeOfExDvdDays
export class TypeOfExDvdDays extends BasicModel {}
export class TypeOfExDvdDaysAudit extends BasicModelAudit {
  TypeOfExDvdDaysAuditID: number;
}
// TypeOfPaymentLagDays
export class TypeOfPaymentLagDays extends BasicModel {}
export class TypeOfPaymentLagDaysAudit extends BasicModelAudit {
  TypeOfPaymentLagDaysAuditID: number;
}
// DayType
export class DayType extends BasicModel {}
export class DayTypeAudit extends BasicModelAudit {
  DayTypeAuditID: number;
}
// Frequency
export class Frequency extends BasicModel {}
export class FrequencyAudit extends BasicModelAudit {
  FrequencyAuditID: number;
}
// OptionStyle
export class OptionStyle extends BasicModel {}
export class OptionStyleAudit extends BasicModelAudit {
  OptionStyleAuditID: number;
}
// Settlement
export class Settlement extends BasicModel {}
export class SettlementAudit extends BasicModelAudit {
  SettlementAuditID: number;
}
// Indexation
export class Indexation extends BasicModel {}
export class IndexationAudit extends BasicModelAudit {
  IndexationAuditID: number;
}
// Mode
export class Mode extends BasicModel {}
export class ModeAudit extends BasicModelAudit {
  ModeAuditID: number;
}

export class EquityClass extends BasicModel {}
export class EquityClassAudit extends BasicModelAudit {
  EquityClassAuditID: number;
}

export class EquityType extends BasicModel {}
export class EquityTypeAudit extends BasicModelAudit {
  EquityTypeAuditID: number;
}

export class CorpActionType extends BasicModel {}
export class CorpActionTypeAudit extends BasicModelAudit {
  CorpActionTypeAuditID: number;
}

export class SwiftCode extends BasicModel {}
export class SwiftCodeAudit extends BasicModelAudit {
  SwiftCodeAuditID: number;
}

export class QuotationMode extends BasicModel {}
export class QuotationModeAudit extends BasicModelAudit {
  QuotationModeAuditID: number;
}

export class StockExchange extends BasicModel {}
export class StockExchangeAudit extends BasicModelAudit {
  StockExchangeAuditID: number;
}

//new fields

export class Depositaire extends BasicModel {}
export class DepositaireAudit extends BasicModelAudit {
  DepositaireAuditID: number;
}

export class InterestType extends BasicModel {}
export class InterestTypeAudit extends BasicModelAudit {
  InterestTypeAuditID: number;
}

export class LegalStatus extends BasicModel {}
export class LegalStatusAudit extends BasicModelAudit {
  LegalStatusAuditID: number;
}

export class MarketType extends BasicModel {}
export class MarketTypeAudit extends BasicModelAudit {
  MarketTypeAuditID: number;
}

export class MaturityCode extends BasicModel {}
export class MaturityCodeAudit extends BasicModelAudit {
  MaturityCodeAuditID: number;
}

export class PriceQuotationMode extends BasicModel {}
export class PriceQuotationModeAudit extends BasicModelAudit {
  PriceQuotationModeAuditID: number;
}

export class QuotationType extends BasicModel {}
export class QuotationTypeAudit extends BasicModelAudit {
  QuotationTypeAuditID: number;
}
;
export class RateType extends BasicModel {}
export class RateTypeAudit extends BasicModelAudit {
  RateTypeAuditID: number;
}

export class ReferenceRateType extends BasicModel {}
export class ReferenceRateTypeAudit extends BasicModelAudit {
  ReferenceRateTypeAuditID: number;
}

export class RoundingMethod extends BasicModel {}
export class RoundingMethodAudit extends BasicModelAudit {
  RoundingMethodAuditID: number;
}

export class RiskCategory extends BasicModel {}
export class RiskCategoryAudit extends BasicModelAudit {
  RiskCategoryAuditID: number;
}

export class YieldFormula extends BasicModel {}
export class YieldFormulaAudit extends BasicModelAudit {
  YieldFormulaAuditID: number;
}

export class QuantityType extends BasicModel {}
export class QuantityTypeAudit extends BasicModelAudit {
  QuantityTypeAuditID: number;
}
export class ValidationStatus extends BasicModel {}
export class ValidationStatusAudit extends BasicModelAudit {
  ValidationStatusAuditID: number;
}
export class SocieteGestion extends BasicModel {}
export class SocieteGestionAudit extends BasicModelAudit {
  SocieteGestionAuditID: number;
}

export class SecuritySector extends BasicModel {}
export class SecuritySectorAudit extends BasicModelAudit {
  SecuritySectorAuditID: number;
}

export class RateNature extends BasicModel {}
export class RateNatureAudit extends BasicModelAudit {
  RateNatureAuditID: number;
}

export class DateRollingConvention extends BasicModel {}
export class DateRollingConventionAudit extends BasicModelAudit {
  DateRollingConventionAuditID: number;
}

export class SecteurGestion extends BasicModel {}
export class SecteurGestionAudit extends BasicModelAudit {
  SecteurGestionAuditID: number;
}

export class QuotationNature extends BasicModel {}
export class QuotationNatureAudit extends BasicModelAudit {
  QuotationNatureAuditID: number;
}

export class RiskSecteur extends BasicModel {}
export class RiskSecteurAudit extends BasicModelAudit {
  RiskSecteurAuditID: number;
}
