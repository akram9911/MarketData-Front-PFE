import { EquityDto } from "./equity-dto.model";

export class EquitySearchCriteria {
  StartIntroductionDate: Date ;
  EndIntroductionDate: Date;
  IsDelisted: boolean;
  Quotation: boolean;
  Equity: EquityDto;

  constructor(){
      this.Equity = new EquityDto()
  }
}
