import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { TablesMap } from "src/app/core/models/enums/tables.enum";
import { NavfieldsMap } from "src/app/core/models/enums/nav-fields.enum";
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DefaultValuesService } from "../../services/default-values.service";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"]
})
export class EditComponent implements OnInit {
  _editForm: FormGroup;

  tables = TablesMap;
  navfields = NavfieldsMap;

  errors;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _defaultValueService: DefaultValuesService,
    private _fb: FormBuilder,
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
      DefaultValue: ["", [Validators.required, ServerValidation]]
    });
  }

  patchForm() {
    this._defaultValueService.GetById(this.data.ID).subscribe(res => {
      this._editForm.patchValue({
        Tables: res.Tables,
        Navfields: res.Navfields,
        DefaultValue: res.DefaultValue
      });
    });
  }

  submit() {
    this._defaultValueService.Update(this.data.ID,this._editForm.value).subscribe(
      res => {
        this.dialogRef.close(1);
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
      });
    });
    this._cdr.detectChanges();
  }
}
