import { FundingRateConfiguration } from "../../funding-rate-config/models/funding-rate-config.model";

export class EffectiveFundingRate {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  FundingRateConfigID: number;
  FundingRateConfig: FundingRateConfiguration;
  Date: Date;
  DepositRate: number;
  LendingRate: number;
}
