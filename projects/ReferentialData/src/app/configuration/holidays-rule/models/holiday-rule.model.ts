import { IModel } from 'src/app/core/models/model';
import { Calendar } from '../../../common/models/common-models.model';
import { HolidayRecurrence } from 'projects/ReferentialData/src/app/common/enums/holiday-recurrence.enum';

export class HolidayRule implements IModel{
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
