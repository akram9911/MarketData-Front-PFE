import { DataSourceType } from "src/app/core/common";
import { Equity } from "../../actions/models/equity.model";
import { Bond } from "../../bonds/models/bond.model";
import {
  AssetClass,
  BondSubClass,
  CentralizingAgent,
  City,
  Country,
  Currency,
  Form,
  Frequency,
  Indexation,
  Issuer,
  MarketType,
  MaturityCode,
  OpcvmFundType,
  QuantityType,
  QuotationMode,
  QuotationNature,
  QuotationType,
  SecuritySector,
  SocieteGestion,
  StockExchange,
  ValidationStatus,
} from "../../common/models/common-models.model";

export class Opcvm {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  DataSourceType: DataSourceType;
  Isin: string;
  Ticker: string;
  Cusip: string;
  Tick: number;
  Name: string;
  LongName: string;
  AssetSubClassID: number;
  AssetSubClass: BondSubClass;
  AssetClassID: number;
  AssetClass: AssetClass;
  OpcvmFundTypeID: number;
  OpcvmFundType: OpcvmFundType;
  CurrencyID: number;
  Currency: Currency;
  SecuritySectorID: number;
  SecuritySector: SecuritySector;
  IsSubordonne: boolean;
  IsQuotation: boolean;
  QuotationTypeID: number;
  QuotationType: QuotationType;
  QuotationModeID: number;
  QuotationMode: QuotationMode;
  QuotationNatureID: number;
  QuotationNature: QuotationNature;
  TradingSize: number;
  InitialNumberOfShares: number;
  QuantityTypeID: number;
  QuantityType: QuantityType;
  IssuerID: number;
  Issuer: Issuer;
  IssueDate: Date;
  IssueAmount: number;
  IssuePrice: number;
  CountryID: number;
  Country: Country;
  DividendFrequencyID: number;
  DividendFrequency: Frequency;
  IsPayDividend: boolean;
  IsDematerialized: boolean;
  CentralizingAgentID: number;
  CentralizingAgent: CentralizingAgent;
  IsDelisted: boolean;
  DelistingDate: Date;
  IsIndex: boolean;
  IsFundsDecimal: boolean;
  IsDedicated: boolean;
  IsTaxExemption: boolean;
  SocieteGestionID: number;
  SocieteGestion: SocieteGestion;
  IsManaged: boolean;
  FormID: number;
  Form: Form;
  MarketID: number;
  Market: StockExchange;
  MarketTypeID: number;
  MarketType: MarketType;
  NominalDecimal: number;
  ActifNetGlobal: number;
  ValidationStatusID: number;
  ValidationStatus: ValidationStatus;
  FrequencyVLID: number;
  FrequencyVL: Frequency;
  JourVL: number;
  MinFundLimit: number;
  MaxFundLimit: number;
  DividendPolicy: DividendPolicy;

  OpcvmCompositions: OpcvmComposition[] = [];
}

export const OpcvmDtoDefaultValues = new Map<string, any>([
  ["Isin", ""],
  ["ValidationStatusID", "NEW"],
  ["CurrencyID", "MAD"],
  ["IssuerID", "CDG_CAPITAL"],
  ["ExchangeID", "CASABLANCA"],
  ["AssetClassID", "OPCVM"],
  ["QuotationNatureID", "DEFAULT"],
  ["CountryID", "MAR"],
  ["DividendFrequencyID", "ANNUEL"],
  ["QuantityTypeID", "DEFAULT"],
  ["AssetSubClassID", "ANC"],
  ["SecuritySectorID", "DEFAULT"],
]);

export enum OpcvmCompositionType {
  Bond,
  Equity,
}

export const OpcvmCompositionTypeMap = new Map<number, string>([
  [OpcvmCompositionType.Bond, "Bond"],
  [OpcvmCompositionType.Equity, "Equity"],
]);
export const OpcvmCompositionTypeReverseMap = new Map<string, number>([
  ["Bond", OpcvmCompositionType.Bond],
  ["Equity", OpcvmCompositionType.Equity],
]);

export class OpcvmComposition {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  DataSourceType: DataSourceType;
  BondID: number;
  Bond: Bond;
  EquityID: number;
  Equity: Equity;
  OpcvmID: number;
  OPCVM: Opcvm;
  Type: OpcvmCompositionType;
  Weight: number;
  FaceValue: number;
}

export enum DividendPolicy {
  Capitalisation,
  Distribution,
  Choix,
}

export enum JourVL {
  Monday,
  Tuesday,
  Wednesday,
  Thursday,
  Friday,
  Saturday,
  Sunday
}

export const DividendPolicyMap = new Map<number, string>([
  [DividendPolicy.Capitalisation, "Capitalisation"],
  [DividendPolicy.Distribution, "Distribution"],
  [DividendPolicy.Choix, "Choix"],
]);

export const JourVLMap = new Map<number, string>([
  [JourVL.Monday, "Lundi"],
  [JourVL.Tuesday, "Mardi"],
  [JourVL.Wednesday, "Mercredi"],
  [JourVL.Thursday, "Jeudi"],
  [JourVL.Friday, "Vendredi"],
  [JourVL.Saturday, "Samedi"],
  [JourVL.Sunday, "Dimanche"],
]);
