export class BondValuation {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  ValuationDate: Date;
  Isin: string;
  Accrued: number;
  Price: number;
  PricePercentBasis: number;
  PriceMAD: number;
  PricePercentBasisMAD: number;
  CurveName: string;
  Folder: string;
  Quantity: number;
  Desk: string;
  DealValuations: BondDealValuation[];
}

export class BondDealValuation {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  DealID: number;
  ExternalID: number;
  Quantity: number;
  Price: number;
  PricePercentBasis: number;
  PriceMAD: number;
  PricePercentBasisMAD: number;
  BondValuation: BondValuation;
  BondValuationID: number;
}
