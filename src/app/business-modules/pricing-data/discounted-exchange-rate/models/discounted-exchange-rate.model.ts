import { Currency } from "../../components/common/enums/currency.enum";

export class DiscountedExchangeRate {
  ID: number;
  Rate: number;
  TradeDate: Date;
  ValueDate: Date;
  Currency1: Currency;
  Currency2: Currency;
}
