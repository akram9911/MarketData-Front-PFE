import { IModel } from "src/app/core/models/model";
import { Calendar } from "../../../common/models/common-models.model";
import { HolidayRecurrence } from "projects/ReferentialData/src/app/common/enums/holiday-recurrence.enum";
import { DataSourceType } from "src/app/core/common/enums";
import { Month } from "../../../common/enums/month.enum";
import { DayOfWeek } from "../../../common/enums/day-of-week.enum";

export class Holiday implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  DataSourceType: string;
  Date: Date;
  HolidaysRuleID: number;
  HolidaysRule: HolidaysRule;
}

export class HolidayDto {
  Date: string;
  HolidaysRuleID: number;

  public constructor(init?: Partial<HolidayDto>) {
    Object.assign(this, init);
  }
}

export class HolidaysRule {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  DataSourceType: DataSourceType;
  StartDate: Date;
  EndDate: Date;
  HolidayRecurrence: HolidayRecurrence;
  Description: string;

  Day: number;
  Month: Month;
  Year: number;
  DayOrder: number;
  DayOfWeek: DayOfWeek;

  CalendarID: number;
  Calendar: Calendar;

  Holidays: Holiday[]
}

export class HolidaysRuleDto {
  StartDate: string;
  EndDate: string;
  HolidayRecurrence: HolidayRecurrence;
  Description: string;
  Day: number;
  Month: Month;
  Year: number;
  DayOrder: number;
  DayOfWeek: DayOfWeek;
  CalendarID: number;

  public constructor(init?: Partial<HolidaysRuleDto | HolidaysRule>) {
    Object.assign(this, init);
  }

}




export class HolidayRule implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  StartDate: Date;
  EndDate: Date;
  HolidayRecurrence: HolidayRecurrence;
  Description: string;
  CalendarID: number;
  Calendar: Calendar;
}
