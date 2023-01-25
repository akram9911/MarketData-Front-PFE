import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import { FormGroup, FormBuilder, Validators, FormArray } from "@angular/forms";
import { HolidaysRuleService } from "../../services/holidays-rule.service";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import {
  HolidayRecurrence,
  HolidayRecurrenceMap,
} from "projects/ReferentialData/src/app/common/enums/holiday-recurrence.enum";
import { Calendar } from "projects/ReferentialData/src/app/common/models/common-models.model";
import { CalendarService } from "projects/ReferentialData/src/app/basic/services/basic.service";
import { SHORTDATE, SORTSTRING } from "src/app/core/common/helpers/helpers";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { MonthMap } from "projects/ReferentialData/src/app/common/enums/month.enum";
import { DayOfWeekMap } from "projects/ReferentialData/src/app/common/enums/day-of-week.enum";
import { HolidayDto, HolidaysRuleDto } from "../../models/holiday-rule.model";
import { HolidayService } from "../../services/holiday.service";
import { STEPPER_GLOBAL_OPTIONS } from "@angular/cdk/stepper";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
  providers: [
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: { showError: true },
    },
  ],
})
export class AddComponent implements OnInit {
  _addForm: FormGroup;
  dayOfYearSelectorFormGroup: FormGroup;
  generalFormGroup: FormGroup;

  holidayRecurrences = HolidayRecurrenceMap;
  calendars: Calendar[] = [];

  months = MonthMap;
  days = [...Array(31)].map((_, i) => 1 + i);
  years = [...Array(100)].map((_, i) => 1960 + i);
  dayOfWeek = DayOfWeekMap;
  dayOrder = [...Array(7)].map((_, i) => i);

  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _holidayRuleService: HolidaysRuleService,
    private _holidayService: HolidayService,
    private _calendarService: CalendarService,
    private _fb: FormBuilder,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.fillLists();
    this.initForm();
  }

  initForm() {
    this.dayOfYearSelectorFormGroup = this._fb.group({
      Day: [, [ServerValidation]],
      Month: [, [ServerValidation]],
      Year: [, [ServerValidation]],
      DayOrder: [, [ServerValidation]],
      DayOfWeek: [, [ServerValidation]],
    });

    this.generalFormGroup = this._fb.group({
      StartDate: ["", [Validators.required, ServerValidation]],
      EndDate: ["", [Validators.required, ServerValidation]],
      HolidayRecurrence: ["", [ServerValidation]],
      Description: ["", [Validators.required, ServerValidation]],
      CalendarID: ["", [Validators.required, ServerValidation]],
    });
    this._addForm = this._fb.group({
      GeneralGroup: this.generalFormGroup,
      HolidaysList: this._fb.array([]),
      DayOfYearSelectorGroup: this.dayOfYearSelectorFormGroup,
    });
  }

  // Holiday list dynamic form array functions
  get HolidaysListArray() {
    return this._addForm.controls.HolidaysList as FormArray;
  }
  addHoliday() {
    this.HolidaysListArray.push(
      this._fb.group({
        HolidayDate: [, [Validators.required]],
      })
    );
  }

  deleteHoliday(i: number) {
    this.HolidaysListArray.removeAt(i);
  }

  fillLists() {
    this._calendarService.getAll().subscribe((res) => {
      this.calendars = res;
    });
  }

  holidayListOn = false;
  changeStepFlag() {
    this.holidayListOn =
      this.generalFormGroup.value.HolidayRecurrence ===
      HolidayRecurrence.HolidaysList
        ? true
        : false;
  }

  getLabelFromCalendar(id: number): Calendar {
    return this.calendars.find((x) => x.ID == id);
  }

  submit() {
    const val = this.getHolidayRuleFromForm();
    val.StartDate = SHORTDATE(val.StartDate);
    val.EndDate = SHORTDATE(val.EndDate);
    this._holidayRuleService.Add(val).subscribe(
      (res) => {
        if (this.holidayListOn && this.getHolidayList(res.ID).length > 0) {
          this._holidayService.AddItems(this.getHolidayList(res.ID)).subscribe(
            (res) => {
              this.dialogRef.close({
                status: DialogResponseStatus.Success,
              } as DialogResponse);
            },
            (err) => {
              this.errors = err;
            }
          );
        } else {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
          } as DialogResponse);
        }
      },
      (err) => {
        this.errors = err;
        this.matchErrorsWithFormControls();
      }
    );
  }

  getHolidayRuleFromForm(): HolidaysRuleDto {
    return new HolidaysRuleDto(
      Object.assign(
        {},
        { ...this.generalFormGroup.value },
        { ...this.dayOfYearSelectorFormGroup.value }
      )
    );
  }

  getHolidayList(holidayRuleId: number): HolidayDto[] {
    return this.HolidaysListArray.value.map(
      (x) =>
        new HolidayDto({
          Date: SHORTDATE(x.HolidayDate),
          HolidaysRuleID: holidayRuleId,
        })
    );
  }

  matchErrorsWithFormControls() {
    Object.keys(this.errors).map((key) => {
      if (
        [
          "StartDate",
          "EndDate",
          "HolidayRecurrence",
          "Description",
          "CalendarID",
        ].includes(key)
      ) {
        this.generalFormGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      } else if (
        ["Day", "Month", "Year", "DayOrder", "DayOfWeek"].includes(key)
      ) {
        this.dayOfYearSelectorFormGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      }
    });
    // this._cdr.detectChanges();
  }


  onNoClick() {
    this.dialogRef.close({ status: DialogResponseStatus.Cancel });
  }

}
