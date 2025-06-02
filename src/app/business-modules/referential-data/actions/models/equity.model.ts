import {
  AssetClass,
  EquityClass,
  Currency,
  EquityType,
  Issuer,
  Sector,
  QuotationMode,
  CentralizingAgent,
  Form,
  StockExchange,
  Frequency,
  QuantityType,
  Country,
  MaturityCode,
  MarketType,
  ValidationStatus,
  SocieteGestion,
  QuotationNature,
  SecteurGestion,
  SecuritySector,
  RiskSecteur,
  BondSubClass,
  Indexation,
  Depositaire,
  DepositaireCentral,
} from "../../common/models/common-models.model";
import { IModel } from "src/app/core/models/model";
import { EquityTermSheet } from "./equity-term-sheet.model";

export class Equity implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Isin: string;
  Ticker: string;
  Quotation: boolean;
  Description: string;
  IntroductionDate: Date;
  EntitlementDate: Date;
  FirstQuotationDate: Date;
  InitialFaceValue: number;
  InitialNumberOfShares: number;
  IsDelisted: boolean;
  DelistingDate: Date;
  CurrentFaceValue: number;
  CurrentFaceValueDate: Date;
  AssetClassID: number;
  AssetClass: AssetClass;
  EquityClassID: number;
  EquityClass: EquityClass;
  EquityTypeID: number;
  EquityType: EquityType;
  CurrencyID: number;
  Currency: Currency;
  DepositaireID: number;
  Depositaire: Depositaire;
  IssuerID: number;
  Issuer: Issuer;
  SectorID: number;
  Sector: Sector;
  StockExchangeID: number;
  StockExchange: StockExchange;
  QuotationModeID: number;
  QuotationMode: QuotationMode;
  CentralizingAgentID: number;
  CentralizingAgent: CentralizingAgent;
  DividendFrequencyID: number;
  DividendFrequency: Frequency;
  FormID: number;
  Form: Form;
  IsDematerialized: boolean;
  DataSourceType: string;
  EquityTermSheets: EquityTermSheet[];

  //New fields
  IsPayDevidend: boolean;
  IsTaxExemption: boolean;
  MaturityDate: Date;
  TradingSize: number;
  IssuePrice: number;
  IssueYield: number;
  DecimalCount: number;
  CusipCode: string;
  LongName: string;
  QuantityTypeID: number;
  QuantityType: QuantityType;
  CountryID: number;
  Country: Country;
  MaturityCodeID: number;
  MaturityCode: MaturityCode;
  ValidationStatusID: number;
  ValidationStatus: ValidationStatus;
  MarketTypeID: number;
  MarketType: MarketType;
  SocieteGestionID: number;
  SocieteGestion: SocieteGestion;

  //NF v2

  SecuritySectorID: number;
  SecuritySector: SecuritySector;
  SecteurGestionID: number;
  SecteurGestion: SecteurGestion;
  RiskSectorID: number;
  RiskSector: RiskSecteur;
  QuotationNatureID: number;
  QuotationNature: QuotationNature;
  AssetSubClassID: number;
  AssetSubClass: BondSubClass;


  LocalCode: string;
  IsSubordonne: boolean;
  Tick: number;
  IssueAmount: number;
  SettleDays: number;
  FacteurFlottant: number;
  NombreTitreEmis: number;
  CapitalisationGlobale: number;
  CapitalisationCirculation: number;
  Plafonnement: number;

  IndexationRateId:number;
  IndexationRate: Indexation;
  IsIndex: boolean;
  NominalDecimalCount: number;

  DepositaireCentral:DepositaireCentral;
  DepositaireCentralID: number;

  CanValidate:boolean;
  CanPending:boolean;
  CanEdited:boolean;
  CanCanceled:boolean;
  Motif:string;
}
