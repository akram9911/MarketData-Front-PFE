import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import { UntypedFormGroup, UntypedFormBuilder, Validators, FormGroup, FormArray } from "@angular/forms";
import { MatDialogRef as MatDialogRef, MAT_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/dialog";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { NotificationRecipientService } from "../../../services/notification-recipient.service";
import { NotificationTypeMap } from "src/app/business-modules/referential-data/common/enums/tables.enum";
@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  _addForm: UntypedFormGroup;
  errors;

  NotificationTypeMap = NotificationTypeMap;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _notificationRecipientService: NotificationRecipientService,
    private _fb: UntypedFormBuilder,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    // this.fillLists();
    this.initForm();
  }

  initForm() {
    this._addForm = this._fb.group({
      Name: ["", [Validators.required, ServerValidation]],
      Email: ["", [Validators.required, Validators.email, ServerValidation]],
      NotificationPreferences: this._fb.array(this.createNotificationPreferencesControls()),
    });
  }

  createNotificationPreferencesControls() {
    return Array.from(NotificationTypeMap.keys()).map(key => {
      return this._fb.control(false); 
    });
  }

  getNotificationPreferencesControls() {
    return (this._addForm.get('NotificationPreferences') as FormArray).controls;
  }

  get notificationPreferences(): FormArray {
    return this._addForm.get('NotificationPreferences') as FormArray;
  }

  // fillLists() {
  //   this._notificationRecipientService.GetAll().subscribe((res) => {
  //     this.swifCodes = res;
  //   });
  // }

  submit() {
    const selectedPreferences = this._addForm.value.NotificationPreferences
    .map((checked, index) => checked ? { NotificationType: index } : null)
    .filter(value => value !== null);
    const formValue = {
      ...this._addForm.value,
      NotificationPreferences: selectedPreferences
    };

    this._notificationRecipientService.Add(formValue).subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
        } as DialogResponse);
      },
      (err) => {
        this.errors = err;
        this.matchErrorsWithFormControls();
      }
    );
  }

  matchErrorsWithFormControls() {
    Object.keys(this.errors.message).map((key) => {
      this._addForm.controls[key].setErrors({
        ServerValidation: true,
      });
    });
    this._cdr.detectChanges();
  }

  onNoClick() {
    this.dialogRef.close({
      status: DialogResponseStatus.Cancel
    });
  }
}
