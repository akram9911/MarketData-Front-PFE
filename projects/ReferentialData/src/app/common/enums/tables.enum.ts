export enum Tables{
    Bonds = 1,
    Equities,
    BondConvertibilities
}

export const TablesMap = new Map<number, string>([
    [Tables.Bonds, "Bonds"],
    [Tables.BondConvertibilities, "BondConvertibilities"],
    [Tables.Equities,"Equities"]
]);