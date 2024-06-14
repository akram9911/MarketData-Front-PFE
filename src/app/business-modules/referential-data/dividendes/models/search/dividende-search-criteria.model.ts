import { TypeTitreEnum } from "../../../common/enums/common-eums.enum";
import { DividendeDto } from "./dividende-dto.model";

export class DividendeSearchCriteria{
    DividendeDTO:DividendeDto;
    TitreID: number;
    TitreName: string;
    TitreType: TypeTitreEnum;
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
          this.DividendeDTO.CentralizingAgentID != null ||
          this.TitreID!=null 
        ) {
          return true;
        }
        return false;
      }
}