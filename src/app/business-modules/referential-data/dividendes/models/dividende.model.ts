import { IModel } from "src/app/core/models/model";
import { Bond } from "../../bonds/models/bond.model";
import { AssetClass, BondSubClass, CategorieFiscale, CentralizingAgent, Currency, DepositaireCentral, Form, Issuer, ModeReglement, QuantityType, QuotationNature, RiskSecteur, StockExchange, ValidationStatus } from "../../common/models/common-models.model";
import { Equity } from "../../actions/models/equity.model";
import { Opcvm } from "../../opcvm/models/opcvm.model";
import { OpcvmTermSheet } from "../../opcvm/models/opcvm-term-sheet.model";

export class Dividende implements IModel {
    RowVersion: number;
    CreatedOn: Date;
    ID: number;
    Isin: string;
    Quotation: boolean;
    InitialFaceValue: number;
    AssetClassID: number;
    AssetClass: AssetClass;
    AssetSubClassID:number;
    AssetSubClass: BondSubClass;
    CurrencyID: number;
    Currency: Currency;
    IssuerID: number;
    Issuer: Issuer;
    StockExchangeID: number;
    StockExchange: StockExchange;
    CentralizingAgentID: number;
    CentralizingAgent: CentralizingAgent;
    IsDematerialized: boolean;
    QuotationNatureID: number;
    QuotationNature: QuotationNature;
    QuantityTypeID: number;
    QuantityType: QuantityType;
    ValidationStatusID: number;
    ValidationStatus: ValidationStatus;
    IssueAmount: number;
    NombreTitreEmis: number;
    DepositaireCentral: DepositaireCentral;
    DepositaireCentralID: number;
    DebutExercice:Date;
    FinExercice: Date;
    CategorieFiscale: CategorieFiscale;
    CategorieFiscaleID: number;
    ModeReglement: ModeReglement;
    ModeReglementID: number;
    Description:string;
    FormID: number;
    Form:Form;
    Equity: Equity;
    EquityID: number;
    Opcvm: Opcvm;
    OpcvmID: number;
    Bond: Bond;
    BondID: number;
    CanValidate:boolean;
    CanCanceled:boolean;
    Motif:string;
    OpcvmTermSheets: OpcvmTermSheet[]
}


