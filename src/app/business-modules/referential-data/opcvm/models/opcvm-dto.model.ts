import { OpcvmTermSheet } from "./opcvm-term-sheet.model";
import { OpcvmCompositionType } from "./opcvm.model";

export class OpcvmDto {
  Isin: string;
  Ticker: string;
  Cusip: string;
  Tick: number;
  Name: string;
  LongName: string;
  AssetSubClassID: number;
  AssetClassID: number;
  OpcvmFundTypeID: number;
  CurrencyID: number;
  SecuritySectorID: number;
  IsSubordonne: boolean;
  IsQuotation: boolean;
  QuotationTypeID: number;
  QuotationModeID: number;
  QuotationNatureID: number;
  TradingSize: number;
  CurrentFaceValue: number;
  CurrentFaceValueDate: string;
  InitialNumberOfShares: number;
  QuantityTypeID: number;
  IssuerID: number;
  IssueDate: string;
  IssueAmount: number;
  IssuePrice: number;
  CountryID: number;
  DividendFrequencyID: number;
  IsPayDividend: boolean;
  IsDematerialized: boolean;
  CentralizingAgentID: number;
  OpcvmTermSheets: OpcvmTermSheet[]
  IsDelisted: boolean;
  DelistingDate: string;
  IsIndex: boolean;
  IsFundsDecimal: boolean;
  IsDedicated: boolean;
  IsTaxExemption: boolean;
  SocieteGestionID: number;
  IsManaged: boolean;
  FormID: number;
  MarketID: number;
  MarketTypeID: number;
  NominalDecimal: number;
  ActifNetGlobal: number;
  ValidationStatusID: number;
  FrequencyVLID: number;
  JourVLID: number;
  MinFundLimit: number;
  MaxFundLimit: number;
  DividendPolicyID: number;
  DepositaireCentralID: number=null;
  DepositaireID:number=null;
  CategorieFiscaleID:number=null;
  ModeReglementID:number=null;
  CodeAMMC:string;
  MinCapital:number;
  StatutLegalID:number=null;
  Motif:string;
  public constructor(init?: Partial<OpcvmDto>) {
    Object.assign(this, init);
  }
}


export class OpcvmCompositionDto {
  ID: number;
  BondID : number;
  EquityID: number;
  OpcvmID: number;
  Type: OpcvmCompositionType;
  Weight: number;
  FaceValue: number;

  public constructor(init?: Partial<OpcvmCompositionDto>) {
    Object.assign(this, init);
  }
}
