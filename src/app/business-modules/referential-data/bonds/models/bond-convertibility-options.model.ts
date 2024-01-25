import {
  AssetClass,
  DateRolling,
  DayType,
  Frequency,
  OptionStyle,
  Settlement,
} from "../../components/common/models/common-models.model";

export class BondConvertibilityOptions {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  StartDate: Date;
  EndDate: Date;
  ConvertedSecurityAssetClassID: number;
  ConvertedSecurityAssetClass: AssetClass;
  ConvertedSecurityIsin: string;
  ConversionRatio: number;
  ConversionFrequencyID: number;
  ConversionFrequency: Frequency;
  DateRollingID: number;
  DateRolling: DateRolling;
  ConversionTypeID: number;
  ConversionType: OptionStyle;
  SettlementID: number;
  Settlement: Settlement;
  NotificationPeriod: number;
  AccruedOnConversion: boolean;
  DayTypeID: number;
  DayType: DayType;
  BondID: number;
}

export class BondConvertibilityOptionsDto {
  // Général
  StartDate: string;
  EndDate: string;
  ConvertedSecurityAssetClassID: number;
  ConvertedSecurityIsin: string;
  ConversionRatio: number;
  AccruedOnConversion: boolean;
  // Option
  ConversionTypeID: number;
  ConversionFrequencyID: number;
  SettlementID: number;
  DateRollingID: number;
  NotificationPeriod: number;
  DayTypeID: number;

  BondID: number;

  public constructor(init?: Partial<BondConvertibilityOptionsDto>) {
    Object.assign(this, init);
  }
}
