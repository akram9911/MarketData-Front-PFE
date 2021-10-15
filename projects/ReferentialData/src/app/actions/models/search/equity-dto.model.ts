import { EquityTermSheet } from "../equity-term-sheet.model";

export class EquityDto {
  Isin: string;
  Ticker: string;
  Description: string;
  AssetClassID: number;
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
  EquityTermSheet: EquityTermSheet;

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
  ["InitialFaceValue", 0],
  ["InitialNumberOfShares", 0],
  ["FirstQuotationDate", ""],
  ["EntitlementDate", ""],
  ["Quotation", true],
  ["QuotationModeID", ""],
  ["StockExchangeID", "--"],
  ["IsDelisted", false],
  ["DelistingDate", ""],
  ["DividendFrequencyID", ""],
  ["CurrentFaceValue", 0],
  ["CurrentFaceValueDate", ""],
  ["EquityTermSheet", ""],
]);
