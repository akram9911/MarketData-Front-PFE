import { Currency } from "../../../components/common/enums/currency.enum";

export class FxForwardSearchCriteria {
  tradeDateStart: string;
  tradeDateEnd: string;
  ccy1: Currency;
  ccy2: Currency;
  maturityDateStart: string;
  maturityDateEnd: string;
  pageNo: number;
  pageSize: number;
}
