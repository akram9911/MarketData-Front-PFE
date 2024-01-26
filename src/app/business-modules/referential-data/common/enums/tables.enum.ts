export enum Tables {
  Bonds = 1,
  Equities,
  BondConvertibilities,
  OPCVM
}

export const TablesMap = new Map<number, string>([
  [Tables.Bonds, "Bonds"],
  [Tables.BondConvertibilities, "BondConvertibilities"],
  [Tables.Equities, "Equities"],
  [Tables.OPCVM, "OPCVM"],
]);
