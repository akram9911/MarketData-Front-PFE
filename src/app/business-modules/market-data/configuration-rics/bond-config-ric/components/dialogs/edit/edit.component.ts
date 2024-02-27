import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { SourceApiMap } from "src/app/business-modules/market-data/common/enums.enum";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { BondconfigRicDto } from "../../../models/bond-config-ric-dto.model";
import { BondConfigRic } from "../../../models/bond-config-ric.model";
import { BondConfigRicService } from "../../../services/bond-config-ric.service";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  editForm: UntypedFormGroup;
  config: BondConfigRic;
  errors;

  sourceApiMap = SourceApiMap;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private bondConfigService: BondConfigRicService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.config = { ...this.data } as BondConfigRic;
    this.initForm();
  }

  initForm(): void {
    this.editForm = this.fb.group({
      Ric: [this.config.Ric, [Validators.required, ServerValidation]],
      PriceHistoryTemplate: [
        this.config.PriceHistoryTemplate,
        [Validators.required, ServerValidation],
      ],
      EndOfDayTemplate: [
        this.config.EndOfDayTemplate,
        [Validators.required, ServerValidation],
      ],
      IntraDayTemplate: [
        this.config.IntraDayTemplate,
        [Validators.required, ServerValidation],
      ],
      IsActive: [this.config.IsActive, [Validators.required, ServerValidation]],
      SourceApi: [
        [...this.sourceApiMap].find(
          ([key, val]) => val == this.config.SourceApi
        )[0],
        [Validators.required, ServerValidation],
      ],
      ChainRIC: [this.config.ChainRIC, [ServerValidation]],
      Description: [
        this.config.Description,
        [Validators.required, ServerValidation],
      ],
    });
  }

  submit() {
    if (this.editForm.valid) {
      this.bondConfigService
        .Edit(this.config.ID, this.editForm.value as BondconfigRicDto)
        .subscribe(
          (res) => {
            this.dialogRef.close({
              message: "Config has been successfully edited!",
              status: DialogResponseStatus.Success,
            } as DialogResponse);
          },
          (err) => {
            this.errors = err;
          },
          () => {}
        );
    }
  }

  onNoClick() {
    this.dialogRef.close({
      status: DialogResponseStatus.Cancel,
    } as DialogResponse);
  }
}
