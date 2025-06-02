import { EquityTermSheet } from "../equity-term-sheet.model";

export class EquityDto {
  Isin: string;
  Ticker: string;
  Description: string;
  AssetClassID: number=2;
  EquityClassID: number;
  EquityTypeID: number;
  CurrencyID: number;
  IssuerID: number;
  SectorID: number;
  CentralizingAgentID: number;
  FormID: number;
  IsDematerialized: boolean;

  IntroductionDate: string;
  InitialFaceValue: number;
  InitialNumberOfShares: number;
  FirstQuotationDate: string;
  EntitlementDate: string;

  Quotation: boolean;
  QuotationModeID: number;
  StockExchangeID: number;
  IsDelisted: boolean;
  DelistingDate: string;

  DividendFrequencyID: number;
  CurrentFaceValue: number;
  CurrentFaceValueDate: string;
  EquityTermSheets: EquityTermSheet[];

  //new fields
  IsPayDevidend: boolean;
  IsTaxExemption: boolean;
  MaturityDate: string;
  TradingSize: number;
  IssuePrice: number;
  IssueYield: number;
  DecimalCount: number;
  CusipCode: string;
  LongName: string;
  PriceQuotationModeID: number;
  QuantityTypeID: number;
  CountryID: number;
  MaturityCodeID: number;
  ValidationStatusID: number;
  MarketTypeID: number;
  DepositaireID: number;
  SocieteGestionID: number;
  AssetSubClassID: number;

  DepositaireCentralID: number=null;

  //NF v2
  Tick: number;
  LocalCode: string;
  SecuritySectorID: number;
  SecteurGestionID: number;
  RiskSectorID: number;
  IsSubordonne: boolean;
  QuotationNatureID: number;
  IssueAmount: number;
  SettleDays: number;
  FacteurFlottant: number;
  NombreTitreEmis: number;
  CapitalisationGlobale: number;
  CapitalisationCirculation: number;
  Plafonnement: number;

  IndexationRateId: number;
  IsIndex: boolean;
  NominalDecimalCount: number;
  Motif:string;

  public constructor(init?: Partial<EquityDto>) {
    Object.assign(this, init);
  }
}

export const EquityDtoDefaultValues = new Map<string, any>([
  ["Isin", ""],
  ["Ticker", ""],
  ["Description", ""],
  ["AssetClassID", "ACTION"],
  ["EquityClassID", ""],
  ["EquityTypeID", ""],
  ["CurrencyID", "MAD"],
  ["IssuerID", ""],
  ["SectorID", ""],
  ["CentralizingAgentID", ""],
  ["FormID", "AU PORTEUR"],
  ["IsDematerialized", false],
  ["IntroductionDate", ""],
  ["InitialFaceValue", null],
  ["InitialNumberOfShares", null],
  ["FirstQuotationDate", ""],
  ["EntitlementDate", ""],
  ["Quotation", true],
  ["QuotationModeID", ""],
  ["StockExchangeID", "--"],
  ["IsDelisted", false],
  ["DelistingDate", ""],
  ["DividendFrequencyID", ""],
  ["CurrentFaceValue", null],
  ["CurrentFaceValueDate", ""],
  ["EquityTermSheet", ""],
  ["ValidationStatusID", "NEW"],
]);
