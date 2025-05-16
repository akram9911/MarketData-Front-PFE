export enum Tables {
  Bonds = 1,
  Equities,
  BondConvertibilities,
  OPCVM,
  Dividendes
}

export const TablesMap = new Map<number, string>([
  [Tables.Bonds, "Bonds"],
  [Tables.BondConvertibilities, "BondConvertibilities"],
  [Tables.Equities, "Equities"],
  [Tables.OPCVM, "OPCVM"],
  [Tables.Dividendes, "Dividendes"],
]);

export enum NotificationType {
  InstrumentCreated,
}

export const NotificationTypeMap = new Map<number, string>([
  [NotificationType.InstrumentCreated, "InstrumentCreated"],
]);