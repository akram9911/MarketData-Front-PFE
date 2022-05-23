import { CashCurrencyEnum } from "../../funding-rate-config/models/funding-rate-config.model";

export class CashflowFunding {
  OperationDate: Date;
  CumulatedFunding: number;
  FundingCost: number;
  Currency: CashCurrencyEnum;
  Folder: string;
}
