import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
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
      CurveType: [this.data.element?.CurveType],
      CurrencyOne: [this.data.element?.CurrencyOne],
      CurrencyTwo: [this.data.element?.CurrencyTwo],
      Tenor: [this.data.element?.Tenor],
      Issuer: [ this.data.element?.Issuer ],
      Country: [this.data.element?.Country],
    });
  }

  checkCurveType() {
    return [
      CurveType.BOND,
      CurveType.BAMCurveZC,
      CurveType.BAMCurveTenors,
    ].includes(this.updateForm.value.CurveType);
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
      }
    );
  }

  onNoClick(): void {
    this.dialogRef.close({ status: DialogResponseStatus.Cancel });
  }
}
