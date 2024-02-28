import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import { UntypedFormGroup, UntypedFormBuilder, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { DefaultValuesService } from "../../../services/default-values.service";
import { NavfieldsMap } from "../../../../../common/enums/nav-fields.enum";
import { TablesMap } from "../../../../../common/enums/tables.enum";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  _editForm: UntypedFormGroup;

  tables = TablesMap;
  navfields = NavfieldsMap;

  errors;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _defaultValueService: DefaultValuesService,
    private _fb: UntypedFormBuilder,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.initForm();
    this.patchForm();
  }

  initForm() {
    this._editForm = this._fb.group({
      Tables: ["", [Validators.required, ServerValidation]],
      Navfields: ["", [Validators.required, ServerValidation]],
      DefaultValue: ["", [Validators.required, ServerValidation]],
    });
  }

  patchForm() {
    this._defaultValueService.GetById(this.data.ID).subscribe((res) => {
      this._editForm.patchValue({
        Tables: res.Tables,
        Navfields: res.Navfields,
        DefaultValue: res.DefaultValue,
      });
    });
  }

  submit() {
    this._defaultValueService
      .Update(this.data.ID, this._editForm.value)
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
    this.dialogRef.close(null);
  }
}
