import {
  DayType,
  DateRolling,
  Frequency,
  OptionStyle,
} from "../../components/common/models/common-models.model";
import { OptionTypes } from "../../components/common/enums/common-eums.enum";

export class BondEuropeanOption {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  StartDate: Date;
  EndDate: Date;
  Strike: number;
  OptionFrequencyID: number;
  OptionFrequency: Frequency;
  DateRollingID: number;
  DateRolling: DateRolling;
  OptionStyleID: number;
  OptionStyle: OptionStyle;
  OptionType: OptionTypes;
  DayTypeID: number;
  DayType: DayType;
  NotificationPeriod: number;
  BondID: number;
}

export class BondEuropeanOptionDto {
  // general
  OptionType: string;
  StartDate: string;
  EndDate: string;
  Strike: number;
  OptionStyleID: number;
  // conventions
  OptionFrequencyID: number;
  DateRollingID: number;
  NotificationPeriod: number;
  DayTypeID: number;

  BondID: number;

  public constructor(init?: Partial<BondEuropeanOptionDto>) {
    Object.assign(this, init);
  }
}
