import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { DefaultValuesService } from "../../services/default-values.service";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import { NavfieldsMap } from "projects/ReferentialData/src/app/common/enums/nav-fields.enum";
import { TablesMap } from "projects/ReferentialData/src/app/common/enums/tables.enum";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  _addForm: FormGroup;
  tables = TablesMap;
  navfields = NavfieldsMap;
  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _defaultValueService: DefaultValuesService,
    private _fb: FormBuilder,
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
