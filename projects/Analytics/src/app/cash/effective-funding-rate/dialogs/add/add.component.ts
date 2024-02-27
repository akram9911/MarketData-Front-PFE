import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { FundingRateConfiguration, TmpReference } from "../../../funding-rate-config/models/funding-rate-config.model";
import { FundingRateConfigService } from "../../../funding-rate-config/services/funding-rate-config.service";
import { EffectiveFundingRateService } from "../../services/effective-funding-rate.service";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  addForm: UntypedFormGroup;
  fundingRateConfigs : FundingRateConfiguration[] = []
  errors;
  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: UntypedFormBuilder,
    private _service: EffectiveFundingRateService,
    private fundingRatesService :FundingRateConfigService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.getFundingRateConfigs()
  }

  initForm(): void {
    this.addForm = this.fb.group({
      FundingRateConfigID: [this.data?.ID || null, [Validators.required]],
      Date: [, [Validators.required]],
      DepositRate: [, [Validators.required]],
      LendingRate: [, [Validators.required]],
    });
  }

  getFundingRateConfigs() : void {
    this.fundingRatesService.GetAll().subscribe(res => {
      this.fundingRateConfigs = res.filter(x => x.TmpReference == "Effective")
    },err => {
      this.fundingRateConfigs = []
    })
  }

  submit(): void {
    if (this.addForm.valid) {
      this._service.Add(this.addForm.value).subscribe(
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
