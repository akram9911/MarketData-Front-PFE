import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import { UntypedFormGroup, UntypedFormBuilder, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { DefaultValuesService } from "../../../services/default-values.service";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { NavfieldsMap } from "../../../../../common/enums/nav-fields.enum";
import { TablesMap } from "../../../../../common/enums/tables.enum";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  _addForm: UntypedFormGroup;
  tables = TablesMap;
  navfields = NavfieldsMap;
  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _defaultValueService: DefaultValuesService,
    private _fb: UntypedFormBuilder,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this._addForm = this._fb.group({
      Tables: ["", [Validators.required, ServerValidation]],
      Navfields: ["", [Validators.required, ServerValidation]],
      DefaultValue: ["", [Validators.required, ServerValidation]],
    });
  }

  submit() {
    this._defaultValueService.Add(this._addForm.value).subscribe(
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
      this._addForm.controls[key].setErrors({
        ServerValidation: true,
      });
    });
    this._cdr.detectChanges();
  }

  onNoClick() {
    this.dialogRef.close(null);
  }
}
