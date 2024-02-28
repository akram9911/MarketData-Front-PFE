import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import {
  InternalEquityTypeMap,
  SourceApiMap,
} from "src/app/business-modules/market-data/common/enums.enum";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { EquityConfigRicDto } from "../../../models/equity-config-ric-dto.model";
import { EquityConfigRic } from "../../../models/equity-config-ric.model";
import { EquityConfigRicService } from "../../../services/equity-config-ric.service";
import { Currency } from "projects/Deals/src/app/common/basic.model";
import { CurrencyService } from "src/app/business-modules/market-data/basic/services/basic.service";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  config: EquityConfigRic;
  editForm: UntypedFormGroup;
  errors;
  currencies: Currency[] = [];
  sourceApiMap = SourceApiMap;
  types = InternalEquityTypeMap;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private configService: EquityConfigRicService,
    private currencyService: CurrencyService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.config = { ...this.data } as EquityConfigRic;
    this.initForm();
    this.fillLists();
  }
  fillLists(): void {
    this.currencyService.getAll().subscribe(
    (res) => {
      this.currencies = res;
    },
    (err) => {
      console.log(err);
    }
  );
}
  initForm(): void {
    this.editForm = this.fb.group({
      Ric: [this.config.Ric, [Validators.required, ServerValidation]],
      Description: [
        this.config.Description,
        [Validators.required, ServerValidation],
      ],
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
      Type: [
        [...this.types].find(([key, val]) => val == this.config.Type)[0],
        [ServerValidation],
      ],
      CurrencyID: [
        this.config.CurrencyID,
        [Validators.required, ServerValidation],
      ],
    });
  }

  submit() {
    if (this.editForm.valid) {
      this.configService
        .Edit(this.config.ID, this.editForm.value as EquityConfigRicDto)
        .subscribe(
          (res) => {
            this.dialogRef.close({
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
