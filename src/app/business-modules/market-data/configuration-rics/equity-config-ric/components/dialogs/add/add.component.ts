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
import { EquityConfigRicService } from "../../../services/equity-config-ric.service";
import { CurrencyService } from "src/app/business-modules/market-data/basic/services/basic.service";
import { Currency } from "projects/Deals/src/app/common/basic.model";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  addForm: UntypedFormGroup;
  errors;
  currencies: Currency[] = [];
  sourceApiMap = SourceApiMap;
  types = InternalEquityTypeMap;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private configService: EquityConfigRicService,
    private currencyService: CurrencyService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fillLists();
  }

  initForm(): void {
    this.addForm = this.fb.group({
      Ric: ["", [Validators.required, ServerValidation]],
      Description: ["", [Validators.required, ServerValidation]],
      PriceHistoryTemplate: [false, [Validators.required, ServerValidation]],
      EndOfDayTemplate: [false, [Validators.required, ServerValidation]],
      IntraDayTemplate: [false, [Validators.required, ServerValidation]],
      IsActive: [false, [Validators.required, ServerValidation]],
      SourceApi: [1, [Validators.required, ServerValidation]],
      Type: ["", [ServerValidation]],
      CurrencyID: ["", [Validators.required, ServerValidation]],
    });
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
  submit() {
    if (this.addForm.valid) {
      this.configService
        .Add(this.addForm.value as EquityConfigRicDto)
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
