import { C } from "@angular/cdk/keycodes";
import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import { Observable } from "rxjs";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  CurveConfigCountry,
  CurveConfigCurrency,
  CurveConfigTenor,
  CurveConfigTenorMap,
  CurveType,
} from "../../../../common/enums";
import { CurveTypeConfig } from "../../models/curve-type-config.model";
import { CurveTypeConfigService } from "../../services/curve-type-config.service";

@Component({
  selector: "app-update-curve-type-config",
  templateUrl: "./update-curve-type-config.component.html",
  styleUrls: ["./update-curve-type-config.component.scss"],
})
export class UpdateCurveTypeConfigComponent implements OnInit {
  updateForm: FormGroup;
  errors;
  curveType = CurveType;
  countries = CurveConfigCountry;
  currencies = CurveConfigCurrency;
  tenors = CurveConfigTenor;

  constructor(
    public dialogRef: MatDialogRef<UpdateCurveTypeConfigComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private curveTypeConfigService: CurveTypeConfigService
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.updateForm = this.fb.group({
      Name: [this.data.element?.Name, [ServerValidation]],
      CurveType: [this.data.element?.CurveType, [ServerValidation]],
      CurrencyOne: [this.data.element?.CurrencyOne, [ServerValidation]],
      CurrencyTwo: [this.data.element?.CurrencyTwo, [ServerValidation]],
      Tenor: [this.data.element?.Tenor, [ServerValidation]],
      Issuer: [this.data.element?.Issuer, [ServerValidation]],
      Country: [this.data.element?.Country, [ServerValidation]],
    });

    this.updateForm.get("CurveType").valueChanges.subscribe((v) => {
      if (!this.checkCurveType()) {
        this.updateForm.get("Country").enable();
        this.updateForm.get("Issuer").enable();
      } else {
        this.updateForm.get("Country").disable();
        this.updateForm.get("Issuer").disable();
      }
    });
  }

  checkCurveType() {
    return (
      ["BOND", "BAMCurveZC", "BAMCurveTenors"].indexOf(
        this.updateForm.value.CurveType
      ) > -1
    );
  }

  submit(): void {
    //TODO ; hide country and issuer in case of (bond , zc, tenor)
    //filter curve types by currency or (no currency )
    let obs: Observable<CurveTypeConfig>;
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
