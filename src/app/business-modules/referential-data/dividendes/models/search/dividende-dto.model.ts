import { DividendeTermSheet } from "../dividende-term-sheet.model";

export class DividendeDto{
    Isin: string;
    Quotation: boolean;
    InitialFaceValue: number;
    AssetClassID: number;
    CurrencyID: number;
    IssuerID: number;
    StockExchangeID: number;
    CentralizingAgentID: number;
    IsDematerialized: boolean;
    QuotationNatureID: number;
    QuantityTypeID: number;
    ValidationStatusID: number;
    IssueAmount: number;
    NombreTitreEmis: number;
    DepositaireCentralID: number;
    BondID: number;
    DebutExercice:Date;
    FinExercice: Date;
    CategorieFiscaleID: number;
    ModeReglementID: number;
    Description:string;
    FormID: number;
    AssetSubClassID:number;
    EquityID: number;
    OpcvmID: number;
    Motif:string;
    DividendeTermSheets: DividendeTermSheet[]
}

export const DividendeDtoDefaultValues = new Map<string, any>([
    ["FormID", ""],
    ["InitialFaceValue", 1],
    ["CurrencyID", ""],
    ["StockExchangeID", ""],
    ["QuotationNatureID", ""],
    ["QuantityTypeID", ""],
    ["IssueAmount", 1],
    ["NombreTitreEmis", 1],
    ["DepositaireCentralID", ""],
    ["CategorieFiscaleID", ""],
    ["ModeReglementID", ""],
    ["DebutExercice", ""],
    ["FinExercice", ""],
  ]);
  