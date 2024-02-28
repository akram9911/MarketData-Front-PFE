import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import { UntypedFormGroup, UntypedFormBuilder, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
import { SwiftCode } from "../../../../../common/models/common-models.model";
import { RequiredFieldsService } from "../../../services/required-fields.service";
import { SwiftCodesService } from "../../../../../basic/services/basic.service";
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
  _addForm: UntypedFormGroup;
  swifCodes: SwiftCode[] = [];

  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _requiredFieldService: RequiredFieldsService,
    private _swiftCodeService: SwiftCodesService,
    private _fb: UntypedFormBuilder,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.fillLists();
    this.initForm();
  }

  initForm() {
    this._addForm = this._fb.group({
      SwiftCodeID: ["", [Validators.required, ServerValidation]],
      NewIsin: [false, [ServerValidation]],
      ParityIn: [false, [ServerValidation]],
      ParityOut: [false, [ServerValidation]],
      Price: [false, [ServerValidation]],
      ExDate: [false, [ServerValidation]],
      LastTradingDate: [false, [ServerValidation]],
      OptionPeriodStart: [false, [ServerValidation]],
      OptionPeriodEnd: [false, [ServerValidation]],
      OldName: [false, [ServerValidation]],
      NewName: [false, [ServerValidation]],
    });
  }

  fillLists() {
    this._swiftCodeService.getAll().subscribe((res) => {
      this.swifCodes = res;
    });
  }

  submit() {
    this._requiredFieldService.Add(this._addForm.value).subscribe(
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
    this.dialogRef.close({
      status: DialogResponseStatus.Cancel
    });
  }
}
