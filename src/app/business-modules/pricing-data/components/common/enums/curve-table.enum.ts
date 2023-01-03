export enum CurveTable {
  FUNDING_MAD = 1,
  FUNDING_EUR,
  FUNDING_USD,
  FUNDING_JPY,
  FUNDING_GBP,
  FUNDING_AED,
}

export const CurveTableMap = new Map<number, string>([
  [CurveTable.FUNDING_MAD, "FUNDING_MAD"],
  [CurveTable.FUNDING_EUR, "FUNDING_EUR"],
  [CurveTable.FUNDING_USD, "FUNDING_USD"],
  [CurveTable.FUNDING_JPY, "FUNDING_JPY"],
  [CurveTable.FUNDING_GBP, "FUNDING_GBP"],
  [CurveTable.FUNDING_AED, "FUNDING_AED"],
]);
