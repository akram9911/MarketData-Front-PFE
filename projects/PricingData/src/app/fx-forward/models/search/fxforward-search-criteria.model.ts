import { Currency } from "src/app/core/models/enums/currency.enum";

export class FxForwardSearchCriteria {
  tradeDateStart: Date;
  tradeDateEnd: Date;
  ccy1: Currency;
  ccy2: Currency;
  maturityDateStart: Date;
  maturityDateEnd: Date;
  pageNo : number
  pageSize : number
}
