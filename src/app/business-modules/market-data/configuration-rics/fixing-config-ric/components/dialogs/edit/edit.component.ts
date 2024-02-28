import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import {
  CurrencyService,
  IndexDescriptionService,
  TenorDescriptionService,
} from "../../../../../basic/services/basic.service";
import {
  Currency,
  IndexDescription,
  TenorDescription,
} from "../../../../../common/basic.model";
import { SourceApiMap } from "../../../../../common/enums.enum";
import { forkJoin } from "rxjs";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { FixingConfigRicDto } from "../../../models/fixing-config-ric-dto.model";
import { FixingConfigRic } from "../../../models/fixing-config-ric.model";
import { FixingConfigRicService } from "../../../services/fixing-config-ric.service";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  config: FixingConfigRic;
  editForm: UntypedFormGroup;
  errors;

  currencies: Currency[] = [];
  indexes: IndexDescription[] = [];
  tenorDescriptions: TenorDescription[] = [];
  sourceApiMap = SourceApiMap;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fixingConfigService: FixingConfigRicService,
    private currencyService: CurrencyService,
    private indexService: IndexDescriptionService,
    private tenorService: TenorDescriptionService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.config = { ...this.data } as FixingConfigRic;
    this.initForm();
    this.fillLists();
  }

  fillLists(): void {
    forkJoin([
      this.currencyService.getAll(),
      this.indexService.getAll(),
      this.tenorService.getAll(),
    ]).subscribe(
      (res) => {
        this.currencies = res[0];
        this.indexes = res[1];
        this.tenorDescriptions = res[2];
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
      IndexDescriptionID: [this.config.IndexDescriptionID, [ServerValidation]],
      TenorDescriptionID: [this.config.TenorDescriptionID, [ServerValidation]],
      SourceApi: [
        [...this.sourceApiMap].find(
          ([key, val]) => val == this.config.SourceApi
        )[0],
        [Validators.required, ServerValidation],
      ],
    });
  }

  submit() {
    if (this.editForm.valid) {
      this.fixingConfigService
        .Edit(this.config.ID, this.editForm.value as FixingConfigRicDto)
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
