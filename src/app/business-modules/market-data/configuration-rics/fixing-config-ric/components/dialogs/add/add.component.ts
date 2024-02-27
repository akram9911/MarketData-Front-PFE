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
import { FixingConfigRicService } from "../../../services/fixing-config-ric.service";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  addForm: UntypedFormGroup;
  errors;

  currencies: Currency[] = [];
  indexes: IndexDescription[] = [];
  tenorDescriptions: TenorDescription[] = [];
  sourceApiMap = SourceApiMap;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fixingConfigService: FixingConfigRicService,
    private currencyService: CurrencyService,
    private indexService: IndexDescriptionService,
    private tenorService: TenorDescriptionService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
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
    this.addForm = this.fb.group({
      Ric: ["", [Validators.required, ServerValidation]],
      Description: ["", [Validators.required, ServerValidation]],
      PriceHistoryTemplate: [false, [Validators.required, ServerValidation]],
      EndOfDayTemplate: [false, [Validators.required, ServerValidation]],
      IntraDayTemplate: [false, [Validators.required, ServerValidation]],
      IsActive: [false, [Validators.required, ServerValidation]],
      CurrencyID: ["", [Validators.required, ServerValidation]],
      IndexDescriptionID: ["", [ServerValidation]],
      TenorDescriptionID: ["", [ServerValidation]],
      SourceApi: ["", [Validators.required, ServerValidation]],
    });
  }

  submit() {
    if (this.addForm.valid) {
      this.fixingConfigService
        .Add(this.addForm.value as FixingConfigRicDto)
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
