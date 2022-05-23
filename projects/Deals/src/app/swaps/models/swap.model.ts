import {
  User,
  DealStatus,
  InputMode,
  Currency,
  FloatingRate,
  Folder,
  CounterParty,
  LegType,
} from "../../common/basic.model";

export class SwapDeal {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  KPLUSDealId: number;
  TradeDate: Date;
  Comment: string;
  LiquidationDate: Date;
  LastModification: Date;
  UserId: number;
  User: User;
  UserIdLast: number;
  LastUser: User;
  DealStatusId: number;
  DealStatus: DealStatus;
  InputModeId: number;
  InputMode: InputMode;
  SwapLegs: SwapLeg[];
}

export class SwapDealDto {
  KPLUSDealId: number;
  DealStatusId: number;
  InputModeId: number;
  TradeDate: Date;
  UserId: number;
  UserIdLast: number;
  Comment: string;
  LiquidationDate: Date;
  LastModification: Date;
}

export class SwapLeg {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Indexation: string;
  AdditiveMargin: number;
  MultiplyMargin: number;
  FixedRate: number;
  Basis: string;
  Frequency: string;
  StartDate: Date;
  MaturityDate: Date;
  PrincipalAmount: number;
  AmortizingType: string;
  AmortizingRate: number;
  AmortizationFrequency: string;
  ResetInArrears: string;
  InterestCalcMethod: string;
  PaymentLag: number;
  PaymentLagType: string;
  BusinessDayConv: string;
  EndDateBusinessDayConv: string;
  NominalExchange: string;
  IsPrincipalReset: string;
  Netting: string;
  CurrencyId: number;
  Currency: Currency;
  FloatingRateId: number;
  FloatingRate: FloatingRate;
  FolderId: number;
  Folder: Folder;
  CptyId: number;
  CounterParty: CounterParty;
  SwapDealId: number;
  SwapDeal: SwapDeal;
  LegTypeId: number;
  LegType: LegType;
  SwapSchedules: SwapSchedule[];
  Floor: number;
  Cap: number;
  LockoutDate: Date;
  FixedAmount: number;
  ScheduleGeneration: string;
  IrregularCoupon: string;
  ValuationCurrencyId: number;
  FixingFrequency: string;
}

export class SwapLegDto {
  Indexation: string;
  AdditiveMargin: number;
  MultiplyMargin: number;
  FixedRate: number;
  Basis: string;
  Frequency: string;
  StartDate: Date;
  MaturityDate: Date;
  PrincipalAmount: number;
  AmortizingType: string;
  AmortizingRate: number;
  AmortizationFrequency: string;
  ResetInArrears: string;
  InterestCalcMethod: string;
  PaymentLag: number;
  PaymentLagType: string;
  BusinessDayConv: string;
  EndDateBusinessDayConv: string;
  NominalExchange: string;
  IsPrincipalReset: string;
  Netting: string;
  CurrencyId: number;
  FloatingRateId: number;
  FolderId: number;
  CptyId: number;
  SwapDealId: number;
  LegTypeId: number;
  // unnecessary props
  Floor: number;
  Cap: number;
  LockoutDate: Date;
  FixedAmount: number;
  ScheduleGeneration: string;
  IrregularCoupon: string;
  ValuationCurrencyId: number;
  FixingFrequency: string;
}

export class SwapSchedule {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;

  CashFlowType: string;
  PeriodType: string;

  StartDate: Date;
  EndDate: Date;

  PaymentDate: Date;
  FixingDate: Date;

  Indexation: string;
  Principal: number;
  CashFlow: number;

  Rate: number;
  AdditiveMargin: number;
  MultiplyMargin: number;
  Strike: number;
  MinimumRate: number;
  MaximumRate: number;

  ForwardStartDate: Date;
  ForwardEndDate: Date;

  SwapLegId: number;
  SwapLeg: SwapLeg;

  FloatingRateId: number;
  FloatingRate: FloatingRate;
}

export class SwapScheduleDto {
  EndDate: Date;
  CashFlowType: string;
  PeriodType: string;
  StartDate: Date;
  PaymentDate: Date;
  FixingDate: Date;
  Indexation: string;
  Principal: number;
  CashFlow: number;
  Rate: number;
  AdditiveMargin: number;
  MultiplyMargin: number;
  Strike: number;
  MinimumRate: number;
  MaximumRate: number;
  ForwardStartDate: Date;
  ForwardEndDate: Date;
  SwapLegId: number;
  FloatingRateId: number;
}
