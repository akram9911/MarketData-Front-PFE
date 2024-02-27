import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import { UntypedFormGroup, UntypedFormBuilder, Validators } from "@angular/forms";
import {
  FieldTypeMap,
  ExtractionTemplateMap,
} from "../../../../common/enums.enum";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { FieldMappingService } from "../../../services/field-mapping.service";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  _editForm: UntypedFormGroup;

  fieldTypes = FieldTypeMap;
  extractionTemplates = ExtractionTemplateMap;

  errors;
  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _dssService: FieldMappingService,
    private _fb: UntypedFormBuilder,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this._editForm = this._fb.group({
      DssDescription: ["", [Validators.required, ServerValidation]],
      FiledName: ["", [Validators.required, ServerValidation]],
      FieldType: ["", [Validators.required, ServerValidation]],
      ExtractionTemplate: ["", [Validators.required, ServerValidation]],
      IsActive: [false, [Validators.required, ServerValidation]],
    });

    this._dssService.GetById(this.data.element.ID).subscribe(
      (res) => {
        this._editForm.patchValue({
          DssDescription: res.DssDescription,
          FiledName: res.FiledName,
          FieldType: res.FieldType,
          ExtractionTemplate: res.ExtractionTemplate,
          IsActive: res.IsActive,
        });
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  submit() {
    this._dssService.Edit(this.data.element.ID, this._editForm.value).subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
          message: "Element restoré avec succès",
        });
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
  }
}
