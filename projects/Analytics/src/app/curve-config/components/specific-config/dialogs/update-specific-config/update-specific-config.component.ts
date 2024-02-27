import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { Observable } from "rxjs";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { PricingConfigurationService } from "../../../../services/pricing-configuration.service";
import { CurveResultService } from "../../../curve-type-config/services/curve-result.service";
import { Instrument } from "../../../instrument-configuration/models/instrument-configuration.model";
import { SpecificConfig } from "../../models/specific-config.model";
import { SpecificConfigService } from "../../services/specific-config.service";

@Component({
  selector: "app-update-specific-config",
  templateUrl: "./update-specific-config.component.html",
  styleUrls: ["./update-specific-config.component.scss"],
})
export class UpdateSpecificConfigComponent implements OnInit {
  deals = [];
  criteria = null

  errors;
  constructor(
    public dialogRef: MatDialogRef<UpdateSpecificConfigComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {}

  selectDeals(deals): void {
    this.deals = deals;
  }
  selectCriteria(criteria): void {
    this.criteria = criteria;
  }

  submitToWizard(): void {
    this.dialogRef.close({
      status : DialogResponseStatus.Success,
      data : this.deals,
      criteria : this.criteria
    });
  }
}
