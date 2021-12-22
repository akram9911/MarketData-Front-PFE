export class FundingRateConfiguration {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  TmpReference: TmpReference;
  Spread: number;
  Currency: CashCurrencyEnum;
  Folder: string;
}

export enum TmpReference {
  Tmp = 1,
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
  [TmpReference.Tmp, "Tmp"],
  [TmpReference.Effective, "Effective"],
]);
