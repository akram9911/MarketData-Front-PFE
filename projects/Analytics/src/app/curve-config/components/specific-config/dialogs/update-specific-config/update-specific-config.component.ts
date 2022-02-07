import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import { Observable } from "rxjs";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { PricingConfigurationService } from "../../../../services/pricing-configuration.service";
import { CurveTypeConfigService } from "../../../curve-type-config/services/curve-type-config.service";
import { Instrument } from "../../../instrument-configuration/models/instrument-configuration.model";
import { SpecificConfig } from "../../models/specific-config.model";
import { SpecificConfigService } from "../../services/specific-config.service";

@Component({
  selector: "app-update-specific-config",
  templateUrl: "./update-specific-config.component.html",
  styleUrls: ["./update-specific-config.component.scss"],
})
export class UpdateSpecificConfigComponent implements OnInit {
  updateForm: FormGroup;
  curveTypes = [];
  configs = [];
  instruments = Instrument;

  errors;
  constructor(
    public dialogRef: MatDialogRef<UpdateSpecificConfigComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private specificConfigService: SpecificConfigService,
    private configService: PricingConfigurationService,
    private curveTypeService: CurveTypeConfigService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fillLists();
  }

  initForm(): void {
    this.updateForm = this.fb.group({
      Instrument: [this.data.element?.Instrument, [ServerValidation]],
      DealID: [this.data.element?.DealID, [ServerValidation]],
      ConfigID: [this.data.element?.ConfigID, [ServerValidation]],
      CurveTypeConfigID: [
        this.data.element?.CurveTypeConfigID,
        [ServerValidation],
      ],
    });
  }

  fillLists(): void {
    this.configService.GetAll().subscribe(
      (res) => {
        this.configs = res;
      },
      (err) => {
        this.configs = [];
      }
    );
    this.curveTypeService.GetAll().subscribe(
      (res) => {
        this.curveTypes = res;
      },
      (err) => {
        this.curveTypes = [];
      }
    );
  }

  submit(): void {
    let obs: Observable<SpecificConfig>;
    if (this.data.update) {
      obs = this.specificConfigService.Update(
        this.data.element.ID,
        this.updateForm.value
      );
    } else {
      obs = this.specificConfigService.Add(this.updateForm.value);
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
