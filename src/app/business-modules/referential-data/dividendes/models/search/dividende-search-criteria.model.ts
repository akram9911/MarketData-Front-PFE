import { DividendeDto } from "./dividende-dto.model";

export class DividendeSearchCriteria{
    DividendeDTO:DividendeDto;
    constructor() {
        this.DividendeDTO = new DividendeDto();
      }
      isTouched() { 
        if (
          this.DividendeDTO.Isin != "" ||//
          this.DividendeDTO.CurrencyID != null ||//
          this.DividendeDTO.Description != null ||//
          this.DividendeDTO.StockExchangeID != null ||//
          this.DividendeDTO.IssuerID != null ||//
          this.DividendeDTO.AssetClassID != null ||
          this.DividendeDTO.CentralizingAgentID != null 
        ) {
          return true;
        }
        return false;
      }
}