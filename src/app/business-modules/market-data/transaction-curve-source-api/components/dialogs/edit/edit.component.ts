import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import { UntypedFormGroup, UntypedFormBuilder, Validators } from "@angular/forms";
import {
  SourceApiMap,
  TransactionCurveTypeMap,
} from "../../../../common/enums.enum";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { AddComponent } from "src/app/business-modules/pricing-data/funding-curve/components/dialogs/add/add.component";
import { CruveSourceApiService } from "../../../services/cruve-source-api.service";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  _editForm: UntypedFormGroup;
  sourceapis = SourceApiMap;
  curves = TransactionCurveTypeMap;
  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _curveService: CruveSourceApiService,
    private _fb: UntypedFormBuilder,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this._editForm = this._fb.group({
      Type: ["", [Validators.required, ServerValidation]],
      SourceApi: ["", [Validators.required, ServerValidation]],
    });

    this._curveService.GetById(this.data.element.ID).subscribe(
      (res) => {
        this._editForm.patchValue({
          Type: res.Type,
          SourceApi: res.SourceApi,
        });
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  submit() {
    this._curveService
      .Edit(this.data.element.ID, this._editForm.value)
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
            message: "Element modifié avec succès",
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
