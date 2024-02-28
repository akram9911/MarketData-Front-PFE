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
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  _editForm: UntypedFormGroup;
  swifCodes: SwiftCode[] = [];

  errors;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _requiredFieldService: RequiredFieldsService,
    private _swiftCodeService: SwiftCodesService,
    private _fb: UntypedFormBuilder,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.fillLists();
    this.initForm();
    this.patchForm();
  }

  initForm() {
    this._editForm = this._fb.group({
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

  patchForm() {
    this._requiredFieldService.GetById(this.data.ID).subscribe((res) => {
      this._editForm.patchValue({
        SwiftCodeID: res.SwiftCodeID,
        NewIsin: res.NewIsin,
        ParityIn: res.ParityIn,
        ParityOut: res.ParityOut,
        Price: res.Price,
        ExDate: res.ExDate,
        LastTradingDate: res.LastTradingDate,
        OptionPeriodStart: res.OptionPeriodStart,
        OptionPeriodEnd: res.OptionPeriodEnd,
        OldName: res.OldName,
        NewName: res.NewName,
      });
    });
  }

  fillLists() {
    this._swiftCodeService.getAll().subscribe((res) => {
      this.swifCodes = res;
    });
  }

  submit() {
    this._requiredFieldService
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
    this.dialogRef.close({
      status: DialogResponseStatus.Cancel
    });
  }
}
