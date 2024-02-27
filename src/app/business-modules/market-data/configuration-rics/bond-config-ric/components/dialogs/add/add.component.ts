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
import { BondConfigRicService } from "../../../services/bond-config-ric.service";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  addForm: UntypedFormGroup;
  errors;

  sourceApiMap = SourceApiMap;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private bondConfigService: BondConfigRicService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.addForm = this.fb.group({
      Ric: ["", [Validators.required, ServerValidation]],
      PriceHistoryTemplate: [false, [Validators.required, ServerValidation]],
      EndOfDayTemplate: [false, [Validators.required, ServerValidation]],
      IntraDayTemplate: [false, [Validators.required, ServerValidation]],
      IsActive: [false, [Validators.required, ServerValidation]],
      SourceApi: [1, [Validators.required, ServerValidation]],
      ChainRIC: ["", [ServerValidation]],
      Description: ["", [Validators.required, ServerValidation]],
    });
  }

  submit() {
    if (this.addForm.valid) {
      this.bondConfigService
        .Add(this.addForm.value as BondconfigRicDto)
        .subscribe(
          (res) => {
            this.dialogRef.close({
              message: "Config has been successfully added !",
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
