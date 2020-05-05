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
  [ImportEntity.Bond , "Obligations"],
  [ImportEntity.Equity , "Actions"],
  [ImportEntity.CorporateAction , "OSTs"],
  [ImportEntity.BondCashFlow , "CashFlows"],
  [ImportEntity.BondOption , "Options"],
  [ImportEntity.BondConvertibility , "Convertibilités"],
  [ImportEntity.All , "Tout"],
])
