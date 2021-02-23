import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material";
import { HolidaysRuleService } from "../../services/holidays-rule.service";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import { HolidayRecurrence, HolidayRecurrenceMap } from "projects/ReferentialData/src/app/common/enums/holiday-recurrence.enum";
import { Calendar } from "projects/ReferentialData/src/app/common/models/common-models.model";
import { CalendarService } from "projects/ReferentialData/src/app/basic/services/basic.service";
import { HolidayRule } from '../../models/holiday-rule.model';
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { DialogResponse, DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"]
})
export class EditComponent implements OnInit {
  _editForm: FormGroup;

  selectedHolidayRule : HolidayRule

  holidayRecurrences = HolidayRecurrenceMap;
  calendars: Calendar[] = [];

  errors;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _holidayRuleService: HolidaysRuleService,
    private _calendarService: CalendarService,
    private _fb: FormBuilder,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.fillLists();
    this.initForm();
    this.patchForm()
  }

  initForm() {
    this._editForm = this._fb.group({
      StartDate: ["", [Validators.required, ServerValidation]],
      EndDate: ["", [Validators.required, ServerValidation]],
      HolidayRecurrence: ["", [ServerValidation]],
      Description: ["", [Validators.required, ServerValidation]],
      CalendarID: ["", [Validators.required, ServerValidation]]
    });
  }

  patchForm() {
    this._holidayRuleService.GetById(this.data.ID).subscribe(res => {
      this.selectedHolidayRule = res
      this._editForm.patchValue({
        StartDate: this.selectedHolidayRule.StartDate,
        EndDate: this.selectedHolidayRule.EndDate,
        HolidayRecurrence: this.selectedHolidayRule.HolidayRecurrence,
        Description: this.selectedHolidayRule.Description,
        CalendarID: this.selectedHolidayRule.CalendarID
      })
    })
  }

  fillLists() {
    this._calendarService.getAll().subscribe(res => {
      this.calendars = res;
    });
  }

  submit() {
    let val = {...this._editForm.value}
    val.StartDate = SHORTDATE(val.StartDate)
    val.EndDate = SHORTDATE(val.EndDate)
    this._holidayRuleService.Update(this.selectedHolidayRule.ID,val).subscribe(
      res => {
        this.dialogRef.close({
          status : DialogResponseStatus.Success
        } as DialogResponse);
      },
      err => {
        this.errors = err;
        this.matchErrorsWithFormControls();
      }
    );
  }

  matchErrorsWithFormControls() {
    Object.keys(this.errors).map(key => {
      this._editForm.controls[key].setErrors({
        ServerValidation: true
      })
    });
    this._cdr.detectChanges();
  }
}
