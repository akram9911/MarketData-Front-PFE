export class BondSpreadSetting {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Isin: string;
  Name: string;
  Issuer: string;
  BondSpreadHistories: BondSpreadHistory[];
  Spread: number;
  ValueDate: Date;
}

export class BondSpreadHistory {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Spread: number;
  ValueDate: Date;
  BondSpreadSettingID: number;
  BondSpreadSetting: BondSpreadSetting;
}
