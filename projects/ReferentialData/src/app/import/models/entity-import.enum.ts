export enum ImportEntity{
        Bond,
        Equity,
        CorporateAction,
        BondCashFlow,
        BondOption,
        BondConvertibility,
        All
}

export const ImportEntityMap = new Map<number, string>([
  [ImportEntity.Bond , "Bonds"],
  [ImportEntity.Equity , "Equities"],
  [ImportEntity.CorporateAction , "Corporate Actions"],
  [ImportEntity.BondCashFlow , "CashFlows"],
  [ImportEntity.BondOption , "Options"],
  [ImportEntity.BondConvertibility , "Convertibilities"],
  [ImportEntity.All , "All"],
])
