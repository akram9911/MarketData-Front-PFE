import { Currency } from "../../../common/enums/currency.enum";
import { FundingCurveSWAPDto } from "../swap-curve";
export class FundingCurveSWAPSearchModelDto {
  FundingCurveSWAPDto:FundingCurveSWAPDto;
}
export class SwapCurveSearchCriteria extends FundingCurveSWAPSearchModelDto {
    Currency:Currency;
    constructor() {
        super();
        this.FundingCurveSWAPDto = new FundingCurveSWAPDto();
      }
      isTouched() { 
        if (
          (this.Currency !=null )||
          (this.FundingCurveSWAPDto.CurveName != "")
        ) {
          return true;
        }
        return false;
      }
}