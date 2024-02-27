import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { FundingRateConfiguration } from "../../../funding-rate-config/models/funding-rate-config.model";
import { FundingRateConfigService } from "../../../funding-rate-config/services/funding-rate-config.service";
import { EffectiveFundingRateService } from "../../services/effective-funding-rate.service";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  editForm: UntypedFormGroup;
  fundingRateConfigs: FundingRateConfiguration[] = [];
  errors;
  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: UntypedFormBuilder,
    private _service: EffectiveFundingRateService,
    private fundingRatesService: FundingRateConfigService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.getFundingRateConfigs();
  }

  initForm(): void {
    this.editForm = this.fb.group({
      FundingRateConfigID: [, [Validators.required]],
      Date: [this.data.Date, [Validators.required]],
      DepositRate: [this.data.DepositRate, [Validators.required]],
      LendingRate: [this.data.LendingRate, [Validators.required]],
    });
  }

  getFundingRateConfigs(): void {
    this.fundingRatesService.GetAll().subscribe(
      (res) => {
        this.fundingRateConfigs = res.filter(
          (x) => x.TmpReference == "Effective"
        );
        this.editForm.patchValue({
          FundingRateConfigID: this.data?.FundingRateConfigID,
        });
      },
      (err) => {
        this.fundingRateConfigs = [];
      }
    );
  }

  submit(): void {
    if (this.editForm.valid) {
      this._service.Edit(this.editForm.value, this.data.ID).subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
          } as DialogResponse);
        },
        (err) => {
          this.errors = err;
        }
      );
    }
  }

  onNoClick(): void {
    this.dialogRef.close({
      status: DialogResponseStatus.Cancel,
    });
  }
}
