import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { Observable } from "rxjs";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  CurveConfigCurrency,
  CurveConfigTenor,
  CurveType,
} from "../../../../common/enums";
import { CurveTenorConfig } from "../../models/curve-tenor-config.model";
import { CurveTenorConfigService } from "../../services/curve-tenor-config.service";
import { TenorConfigService } from "../../services/tenor-config.service";

@Component({
  selector: "app-update-curve-tenor-config",
  templateUrl: "./update-curve-tenor-config.component.html",
  styleUrls: ["./update-curve-tenor-config.component.scss"],
})
export class UpdateCurveTenorConfigComponent implements OnInit {
  updateForm: UntypedFormGroup;

  curveTypes = CurveType;
  currencies = CurveConfigCurrency;
  tenors = CurveConfigTenor;
  tenorConfigs = [];

  errors;
  constructor(
    public dialogRef: MatDialogRef<UpdateCurveTenorConfigComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: UntypedFormBuilder,
    private curveTenorConfigService: CurveTenorConfigService,
    private tenorConfigService: TenorConfigService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fillLists()
  }

  initForm(): void {
    this.updateForm = this.fb.group({
      Currency: [this.data.element?.Currency, [ServerValidation]],
      CurveType: [this.data.element?.CurveType, [ServerValidation]],
      TenorConfigs: [
        this.data.element?.TenorConfigs.map((x) => x.ID),
        [ServerValidation],
      ],
    });
  }

  fillLists(): void {
    this.tenorConfigService.GetAll().subscribe(
      (res) => {
        this.tenorConfigs = res;
      },
      (err) => {
        this.tenorConfigs = [];
      }
    );
  }

  submit(): void {
    let obs: Observable<CurveTenorConfig>;
    if (this.data.update) {
      obs = this.curveTenorConfigService.Update(
        this.data.element.ID,
        this.updateForm.value
      );
    } else {
      obs = this.curveTenorConfigService.Add(this.updateForm.value);
    }
    obs.subscribe(
      (res) => {
        this.curveTenorConfigService
          .UpdateTenorConfigs(
            this.data.element?.ID || res.ID,
            this.updateForm.value.TenorConfigs
          )
          .subscribe(
            (tenorConfigsRes) => {
              this.dialogRef.close({
                status: DialogResponseStatus.Success,
              });
            },
            (err) => {
              this.errors = err;
            }
          );
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  onNoClick(): void {
    this.dialogRef.close({
      statuc: DialogResponseStatus.Cancel,
    });
  }
}
