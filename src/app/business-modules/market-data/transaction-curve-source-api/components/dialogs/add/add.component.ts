import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import { CruveSourceApiService } from "../../../services/cruve-source-api.service";
import { UntypedFormGroup, UntypedFormBuilder, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  SourceApiMap,
  TransactionCurveTypeMap,
} from "../../../../common/enums.enum";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  _addForm: UntypedFormGroup;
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
    this._addForm = this._fb.group({
      Type: ["", [Validators.required, ServerValidation]],
      SourceApi: ["", [Validators.required, ServerValidation]],
    });
  }

  submit() {
    this._curveService.Add(this._addForm.value).subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
          message: "Element ajouté avec succès",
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
