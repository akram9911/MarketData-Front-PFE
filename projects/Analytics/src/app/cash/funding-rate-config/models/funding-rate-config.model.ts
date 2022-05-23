export class FundingRateConfiguration {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  TmpReference: string;
  Spread: number;
  Currency: CashCurrencyEnum;
  DayCountConvention: DayCountConvention;
  Fixing: string;
  IsIntraDayTemplate: boolean;
  Folder: string;
}

export enum TmpReference {
  Fixing = 1,
  Effective,
}
export enum CashCurrencyEnum {
  EUR = 1,
  USD,
  MAD,
  JPY,
  GBP,
  CHF,
  CAD,
  DKK,
  AED,
  SEK,
  KWD,
  NOK,
  SAR,
  TND,
  DZD,
  LYD,
  MRO,
  EGP,
}

export const TmpReferenceMap = new Map<number, string>([
  [TmpReference.Fixing, "Fixing"],
  [TmpReference.Effective, "Effective"],
]);


export enum DayCountConvention
{
_ACT_ACT = 1,
_ACT_365 = 2,
_ACT_360 = 3,
_30_360E = 4,
_30_ACT = 5,
ACT_ACT_ISDA = 6
}
