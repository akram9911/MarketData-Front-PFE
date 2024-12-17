export enum InternalCurveType {
  BondCurve = 1,
  MoroccanBondCurve,
  SwapCurve,
  CurrencyBasisCurve,
  Fixing,
}
export const InternalCurveTypeMap = new Map<number, string>([
  [InternalCurveType.BondCurve, "BondCurve"],
  [InternalCurveType.MoroccanBondCurve, "MoroccanBondCurve"],
  [InternalCurveType.SwapCurve, "SwapCurve"],
  [InternalCurveType.CurrencyBasisCurve, "CurrencyBasisCurve"],
  [InternalCurveType.Fixing, "Fixing"],
]);

export enum InternalEquityType {
  Stock = 1,
  Index,
}
export const InternalEquityTypeMap = new Map<number, string>([
  [InternalEquityType.Stock, "Stock"],
  [InternalEquityType.Index, "Index"],
]);

export enum InternalForexType {
  Spot = 1,
  Forward,
  BAMFixing,
}
export const InternalForexTypeMap = new Map<number, string>([
  [InternalForexType.Spot, "Spot"],
  [InternalForexType.BAMFixing, "BAMFixing"],
  [InternalForexType.Forward, "Forward"],
]);

export enum CurveType {
  Bond = 1,
  Swap,
  CCS,
}

export const CurveTypeMap = new Map<number, string>([
  [CurveType.Bond, "Bond"],
  [CurveType.Swap, "Swap"],
  [CurveType.CCS, "CCS"],
]);

export enum FieldType {
  String = 1,
  DateTime,
  Decimal,
  Integer,
}

export const FieldTypeMap = new Map<number, string>([
  [FieldType.String, "String"],
  [FieldType.DateTime, "DateTime"],
  [FieldType.Decimal, "Decimal"],
  [FieldType.Integer, "Integer"],
]);

export enum ExtractionTemplate {
  PriceHistory = 1,
  TimeSeries,
  IntraDay,
  EndOfDay,
  All,
}

export const ExtractionTemplateMap = new Map<number, string>([
  [ExtractionTemplate.PriceHistory, "PriceHistory"],
  [ExtractionTemplate.TimeSeries, "TimeSeries"],
  [ExtractionTemplate.IntraDay, "IntraDay"],
  [ExtractionTemplate.EndOfDay, "EndOfDay"],
  [ExtractionTemplate.All, "All"],
]);

export enum SourceApi {
  BKAM = 1,
  REUTERS,
}

export const SourceApiMap = new Map<number, string>([
  [SourceApi.BKAM, "BKAM"],
  [SourceApi.REUTERS, "REUTERS"],
]);

export enum TransactionCurveType {
  MoroccanBondCurve = 1,
}

export const TransactionCurveTypeMap = new Map<number, string>([
  [TransactionCurveType.MoroccanBondCurve, "MoroccanBondCurve"],
]);

export enum ForexRateFactor {
  One = 1,
  Ten = 10,
  Hundred = 100,
  Thousand = 1000,
}

export const ForexRateFactorMap = new Map<number, string>([
  [ForexRateFactor.One, "1"],
  [ForexRateFactor.Ten, "10"],
  [ForexRateFactor.Hundred, "100"],
  [ForexRateFactor.Thousand, "1000"],
]);