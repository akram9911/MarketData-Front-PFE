import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import { FormGroup, FormBuilder, Validators, FormArray } from "@angular/forms";
import { MatDatepicker, MatDialogRef, MAT_DIALOG_DATA } from "@angular/material";
import { HolidaysRuleService } from "../../services/holidays-rule.service";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import { HolidayRecurrence, HolidayRecurrenceMap } from "projects/ReferentialData/src/app/common/enums/holiday-recurrence.enum";
import { Calendar } from "projects/ReferentialData/src/app/common/models/common-models.model";
import { CalendarService } from "projects/ReferentialData/src/app/basic/services/basic.service";
import { SHORTDATE, SORTSTRING } from "src/app/core/common/helpers/helpers";
import { DialogResponse, DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"]
})
export class AddComponent implements OnInit {
  _addForm: FormGroup;
  dayOfYearSelectorForm : FormGroup;

  holidayRecurrences = HolidayRecurrenceMap;
  calendars: Calendar[] = [];

  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _holidayRuleService: HolidaysRuleService,
    private _calendarService: CalendarService,
    private _fb: FormBuilder,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.fillLists();
    this.initForm();
  }

  initForm() {
    this.dayOfYearSelectorForm = this._fb.group({
      Day : [],
      Month :  [],
      Year: [],
      DayOrder:[],
      DayOfWeek: []
    })
    this._addForm = this._fb.group({
      StartDate: ["", [Validators.required, ServerValidation]],
      EndDate: ["", [Validators.required, ServerValidation]],
      HolidayRecurrence: ["", [ServerValidation]],
      Description: ["", [Validators.required, ServerValidation]],
      CalendarID: ["", [Validators.required, ServerValidation]],
      HolidaysList: this._fb.array([]),
      DayOfYearSelector : this.dayOfYearSelectorForm
    });
  }

  //Holiday list dynamic form array functions
  get HolidaysListArray() {
    return this._addForm.controls['HolidaysList'] as FormArray;
  }
  addHoliday() {
    this.HolidaysListArray.push(
      this._fb.group({
        Year : [,[Validators.required]],
        HolidayDate : [,[Validators.required]]
      })
    );
  }

  deleteHoliday(i: number) {
    this.HolidaysListArray.removeAt(i);
  }

  closeDatePicker(elem: MatDatepicker<any>) {
    elem.close();
  }

  fillLists() {
    this._calendarService.getAll().subscribe(res => {
      this.calendars = res;
    });
  }

  submit() {
    console.log(this._addForm.value)
   /*  let val = {...this._addForm.value}
    val.StartDate = SHORTDATE(val.StartDate)
    val.EndDate = SHORTDATE(val.EndDate)
    this._holidayRuleService.Add(val).subscribe(
      res => {
        this.dialogRef.close({
          status : DialogResponseStatus.Success
        } as DialogResponse);
      },
      err => {
        this.errors = err;
        this.matchErrorsWithFormControls();
      }
    ); */
  }

  matchErrorsWithFormControls() {
    Object.keys(this.errors).map(key => {
      this._addForm.controls[key].setErrors({
        ServerValidation: true
      })
    });
    this._cdr.detectChanges();
  }
}
