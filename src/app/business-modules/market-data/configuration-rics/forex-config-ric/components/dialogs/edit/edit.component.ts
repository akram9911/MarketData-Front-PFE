import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { MatDialogRef as MatDialogRef, MAT_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/dialog";
import {
  CurrencyService,
  TenorDescriptionService,
} from "../../../../../basic/services/basic.service";
import {
  Currency,
  TenorDescription,
} from "../../../../../common/basic.model";
import {
  ForexRateFactorMap,
  InternalForexTypeMap,
  SourceApiMap,
} from "../../../../../common/enums.enum";
import { forkJoin } from "rxjs";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { ForexConfigRicDto } from "../../../models/forex-config-ric-dto.model";
import { ForexConfigRic } from "../../../models/forex-config-ric.model";
import { ForexConfigRicService } from "../../../services/forex-config-ric.service";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  config: ForexConfigRic;
  editForm: UntypedFormGroup;
  errors;

  currencies: Currency[] = [];
  tenorDescriptions: TenorDescription[] = [];
  typesMap = InternalForexTypeMap;
  sourceApiMap = SourceApiMap;
  rateFactorMap = ForexRateFactorMap;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private configService: ForexConfigRicService,
    private currencyService: CurrencyService,
    private tenorService: TenorDescriptionService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.config = { ...this.data } as ForexConfigRic;
    this.initForm();
    this.fillLists();
  }

  fillLists(): void {
    forkJoin([
      this.currencyService.getAll(),
      this.tenorService.getAll(),
    ]).subscribe(
      (res) => {
        this.currencies = res[0];
        this.tenorDescriptions = res[1];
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
      CurrencyID: [
        this.config.CurrencyID,
        [Validators.required, ServerValidation],
      ],
      CurrencyDestID: [this.config.CurrencyDestID, [ServerValidation]],
      Type: [
        [...this.typesMap].find(([key, val]) => val == this.config.Type)[0],
        [Validators.required, ServerValidation],
      ],
      TenorDescriptionID: [this.config.TenorDescriptionID, [ServerValidation]],
      SourceApi: [
        [...this.sourceApiMap].find(
          ([key, val]) => val == this.config.SourceApi
        )[0],
        [ServerValidation],
      ],
      RateFactor: [
        [...this.rateFactorMap].find(([key, val]) => val == this.config.RateFactor)[0],
        [Validators.required, ServerValidation],
      ],
    });
  }

  submit() {
    if (this.editForm.valid) {
      this.configService
        .Edit(this.config.ID, this.editForm.value as ForexConfigRicDto)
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
