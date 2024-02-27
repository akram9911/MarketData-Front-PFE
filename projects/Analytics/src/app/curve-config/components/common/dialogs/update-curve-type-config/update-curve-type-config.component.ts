import { C } from "@angular/cdk/keycodes";
import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { Observable } from "rxjs";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  CurveConfigCountry,
  CurveConfigCurrency,
  CurveConfigTenor,
  CurveConfigTenorMap,
  CurveType,
} from "../../../../common/enums";
import { TenorConfigService } from "../../../curve-tenor-config/services/tenor-config.service";
import { CurveResult } from "../../../curve-type-config/models/curve-result.model";
import { CurveResultService } from "../../../curve-type-config/services/curve-result.service";

@Component({
  selector: "app-update-curve-type-config",
  templateUrl: "./update-curve-type-config.component.html",
  styleUrls: ["./update-curve-type-config.component.scss"],
})
export class UpdateCurveTypeConfigComponent implements OnInit {
  updateForm: UntypedFormGroup;
  errors;
  curveType = CurveType;
  currencies = CurveConfigCurrency;
  tenors = [];

  constructor(
    public dialogRef: MatDialogRef<UpdateCurveTypeConfigComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: UntypedFormBuilder,
    private curveTypeConfigService: CurveResultService,
    private tenorService: TenorConfigService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fillLists();
  }

  fillLists(): void {
    this.tenorService.GetAll().subscribe(
      (res) => {
        this.tenors = res;
      },
      (err) => {
        this.tenors = [];
      }
    );
  }

  initForm(): void {
    this.updateForm = this.fb.group({
      Name: [this.data.element?.Name, [ServerValidation]],
      CurveType: [this.data.element?.CurveType, [ServerValidation]],
      Currency: [this.data.element?.Currency, [ServerValidation]],
      Origin: [this.data.element?.Origin || "UserInput"],
    });
  }

  submit(): void {
    //TODO ; hide country and issuer in case of (bond , zc, tenor)
    //filter curve types by currency or (no currency )
    let obs: Observable<CurveResult>;
    if (this.data.update) {
      obs = this.curveTypeConfigService.Update(
        this.data.element.ID,
        this.updateForm.value
      );
    } else {
      obs = this.curveTypeConfigService.Add(this.updateForm.value);
    }

    obs.subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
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
      this.updateForm.controls[key].setErrors({
        ServerValidation: true,
      });
    });
  }

  onNoClick(): void {
    this.dialogRef.close({ status: DialogResponseStatus.Cancel });
  }
}
