import { Currency } from "../../../common/enums/currency.enum";

export class FundingCurveSearchCriteria {
  tradeDateStart: Date;
  tradeDateEnd: Date;
  pageNo: number;
  pageSize: number;
  currency : Currency
}
