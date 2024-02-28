import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import { UntypedFormGroup, UntypedFormBuilder, Validators, UntypedFormArray } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { HolidaysRuleService } from "../../../services/holidays-rule.service";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
import {
  HolidayRecurrence,
  HolidayRecurrenceMap,
} from "../../../../../common/enums/holiday-recurrence.enum";
import { Calendar } from "../../../../../common/models/common-models.model";
import { CalendarService } from "../../../../../basic/services/basic.service";
import {
  HolidayDto,
  HolidayRule,
  HolidaysRule,
  HolidaysRuleDto,
} from "../../../models/holiday-rule.model";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { MonthMap } from "../../../../../common/enums/month.enum";
import { DayOfWeekMap } from "../../../../../common/enums/day-of-week.enum";
import { HolidayService } from "../../../services/holiday.service";
import { forkJoin } from "rxjs";
import { takeUntil } from "rxjs/operators";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  _editForm: UntypedFormGroup;
  dayOfYearSelectorFormGroup: UntypedFormGroup;
  generalFormGroup: UntypedFormGroup;

  editedHolidayRule: HolidaysRule;

  holidayRecurrences = HolidayRecurrenceMap;
  calendars: Calendar[] = [];

  months = MonthMap;
  days = [...Array(31)].map((_, i) => 1 + i);
  years = [...Array(100)].map((_, i) => 1960 + i);
  dayOfWeek = DayOfWeekMap;
  dayOrder = [...Array(7)].map((_, i) => i);

  errors;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _holidayRuleService: HolidaysRuleService,
    private _holidayService: HolidayService,
    private _calendarService: CalendarService,
    private _fb: UntypedFormBuilder,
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
    this._editForm = this._fb.group({
      GeneralGroup: this.generalFormGroup,
      HolidaysList: this._fb.array([]),
      DayOfYearSelectorGroup: this.dayOfYearSelectorFormGroup,
    });

    this.patchForm();
  }

  patchForm(): void {
    this._holidayRuleService.GetById(this.data.ID).subscribe(
      (res) => {
        this.editedHolidayRule = res;
        this.generalFormGroup.patchValue({
          StartDate: res.StartDate,
          EndDate: res.EndDate,
          HolidayRecurrence: this.getByValue(
            this.holidayRecurrences,
            res.HolidayRecurrence
          ),
          Description: res.Description,
          CalendarID: res.CalendarID,
        });

        // to update the holiday list flag after form value patched
        this.changeStepFlag();

        this.dayOfYearSelectorFormGroup.patchValue({
          Day: res.Day,
          Month: this.getByValue(MonthMap, res.Month),
          Year: res.Year,
          DayOrder: res.DayOrder,
          DayOfWeek: this.getByValue(DayOfWeekMap, res.DayOfWeek),
        });

        res.Holidays.forEach((x) => {
          this.HolidaysListArray.push(
            this._fb.group({
              HolidayDate: [x.Date, [Validators.required]],
              ID: x.ID,
            })
          );
        });
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  getByValue(map, searchValue) {
    for (const [key, value] of map.entries()) {
      if (value === searchValue) { return key; }
    }
  }

  // Holiday list dynamic form array functions
  get HolidaysListArray() {
    return this._editForm.controls.HolidaysList as UntypedFormArray;
  }
  addHoliday() {
    this.HolidaysListArray.push(
      this._fb.group({
        HolidayDate: [, [Validators.required]],
        ID: null,
      })
    );
  }

  deleteHoliday(i: number) {
    if (this.HolidaysListArray.value[i].ID != null) {
      this._holidayService
        .Delete(this.HolidaysListArray.value[i].ID)
        .subscribe((res) => {});
    }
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
    if (this.holidayListOn) {
      this.dayOfYearSelectorFormGroup.patchValue({
        Day: null,
        Month: null,
        Year: null,
        DayOrder: null,
        DayOfWeek: null,
      });
    } else {
      this.HolidaysListArray.patchValue([]);
    }
    const val = this.getHolidayRuleFromForm();
    val.StartDate = SHORTDATE(val.StartDate);
    val.EndDate = SHORTDATE(val.EndDate);

    this._holidayRuleService.Update(this.data.ID, val).subscribe(
      (res) => {
        if (this.holidayListOn && this.HolidaysListArray.value.length > 0) {
          const obs = [];
          this.HolidaysListArray.value.forEach((h) => {
            if (h.ID == null) {
              obs.push(
                this._holidayService.Add(
                  new HolidayDto({
                    Date: h.HolidayDate,
                    HolidaysRuleID: this.data.ID,
                  })
                )
              );
            } else {
              obs.push(
                this._holidayService.Update(
                  h.ID,
                  new HolidayDto({
                    Date: h.HolidayDate,
                    HolidaysRuleID: this.data.ID,
                  })
                )
              );
            }
          });
          forkJoin(obs).subscribe(
            (res) => {
              this.errors = null;
              this.dialogRef.close({
                status: DialogResponseStatus.Success,
              } as DialogResponse);
            },
            (err) => {
              this.errors = err;
            }
          );
        } else {
          if (this.editedHolidayRule.Holidays.length > 0) {
            const obs = [];
            this.editedHolidayRule.Holidays.map((x) => {
              obs.push(this._holidayService.Delete(x.ID));
            });
            forkJoin(obs).subscribe(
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
