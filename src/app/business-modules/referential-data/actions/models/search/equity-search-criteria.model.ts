import { EquityDto } from "./equity-dto.model";

export class EquitySearchCriteria {
  StartIntroductionDate: Date;
  EndIntroductionDate: Date;
  IsDelisted: boolean;
  Quotation: boolean;
  Equity: EquityDto;

  constructor() {
    this.Equity = new EquityDto();
  }

  isTouched() {
    if (
      this.Equity.Isin != "" ||
      this.Equity.CurrencyID != null ||
      this.Equity.Ticker != null ||
      this.Equity.Description != null ||
      this.Equity.EquityClassID != null ||
      this.Equity.EquityTypeID != null ||
      this.Equity.StockExchangeID != null ||
      this.Equity.SectorID != null ||
      this.Equity.IssuerID != null ||
      this.Equity.ValidationStatusID != null ||
      this.StartIntroductionDate != null ||
      this.EndIntroductionDate != null
    ) {
      return true;
    }
    return false;
  }
}
