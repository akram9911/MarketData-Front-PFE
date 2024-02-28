import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { FieldMappingService } from "../../../services/field-mapping.service";
import {
  FieldTypeMap,
  ExtractionTemplateMap,
} from "../../../../common/enums.enum";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  _addForm: UntypedFormGroup;

  fieldTypes = FieldTypeMap;
  extractionTemplates = ExtractionTemplateMap;

  errors;
  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _dssService: FieldMappingService,
    private _fb: UntypedFormBuilder,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this._addForm = this._fb.group({
      DssDescription: ["", [Validators.required, ServerValidation]],
      FiledName: ["", [Validators.required, ServerValidation]],
      FieldType: ["", [Validators.required, ServerValidation]],
      ExtractionTemplate: ["", [Validators.required, ServerValidation]],
      IsActive: [false, [Validators.required, ServerValidation]],
    });
  }

  submit() {
    this._dssService.Add(this._addForm.value).subscribe(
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
      this._addForm.controls[key].setErrors({
        ServerValidation: true,
      });
    });
  }
}
