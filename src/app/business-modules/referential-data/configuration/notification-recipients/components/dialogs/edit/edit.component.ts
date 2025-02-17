import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import { UntypedFormGroup, UntypedFormBuilder, Validators, FormArray } from "@angular/forms";
import { MatDialogRef as MatDialogRef, MAT_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/dialog";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { NotificationRecipientService } from "../../../services/notification-recipient.service";
import { NotificationType, NotificationTypeMap } from "src/app/business-modules/referential-data/common/enums/tables.enum";
@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  _editForm: UntypedFormGroup;
  NotificationTypeMap = NotificationTypeMap;

  errors;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _notificationRecipientService: NotificationRecipientService,
    private _fb: UntypedFormBuilder,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.initForm();
    this.patchForm();
  }

  initForm() {
    this._editForm = this._fb.group({
      Name: ["", [Validators.required, ServerValidation]],
      Email: ["", [Validators.required, ServerValidation]],
      NotificationPreferences: this._fb.array(this.createNotificationPreferencesControls()),
    });
  }

  createNotificationPreferencesControls() {
    return Array.from(NotificationTypeMap.keys()).map(key => {
      return this._fb.control(false);
    });
  }

  getNotificationPreferencesControls() {
    return (this._editForm.get('NotificationPreferences') as FormArray).controls;
  }

  get notificationPreferences(): FormArray {
    return this._editForm.get('NotificationPreferences') as FormArray;
  }

  patchForm() {
    this._notificationRecipientService.GetById(this.data.ID).subscribe((res) => {
      this._editForm.patchValue({
        Name: res.Name,
        Email: res.Email,
      });
      const notificationPreferencesArray = this._editForm.get('NotificationPreferences') as FormArray;

      notificationPreferencesArray.controls.forEach(control => control.setValue(false));

      res.NotificationPreferences.forEach(preference => {
        let notificationType: number;

        if (typeof preference.NotificationType === 'string') {
          notificationType = NotificationType[preference.NotificationType as keyof typeof NotificationType];
        } else {
          notificationType = preference.NotificationType;
        }

        const index = Array.from(NotificationTypeMap.keys()).indexOf(notificationType);
        if (index !== -1) {
          notificationPreferencesArray.at(index).setValue(true);
        }
      });
    });
  }


  submit() {
    const selectedPreferences = this._editForm.value.NotificationPreferences
    .map((checked, index) => checked ? { NotificationType: index } : null)
    .filter(value => value !== null);
    const formValue = {
      ...this._editForm.value,
      NotificationPreferences: selectedPreferences
    };
    this._notificationRecipientService
      .Update(this.data.ID, formValue)
      .subscribe(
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
    Object.keys(this.errors).map((key) => {
      this._editForm.controls[key].setErrors({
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
