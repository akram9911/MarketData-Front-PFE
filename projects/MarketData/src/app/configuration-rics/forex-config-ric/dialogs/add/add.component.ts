import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import {
  CurrencyService,
  TenorDescriptionService,
} from "projects/MarketData/src/app/basic/services/basic.service";
import {
  Currency,
  TenorDescription,
} from "projects/MarketData/src/app/common/basic.model";
import {
  InternalForexTypeMap,
  SourceApiMap,
} from "projects/MarketData/src/app/common/enums.enum";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import { forkJoin } from "rxjs";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { ForexConfigRicDto } from "../../models/forex-config-ric-dto.model";
import { ForexConfigRicService } from "../../services/forex-config-ric.service";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  addForm: FormGroup;
  errors;

  currencies: Currency[] = [];
  tenorDescriptions: TenorDescription[] = [];
  typesMap = InternalForexTypeMap;
  sourceApiMap = SourceApiMap;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private configService: ForexConfigRicService,
    private currencyService: CurrencyService,
    private tenorService: TenorDescriptionService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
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
    this.addForm = this.fb.group({
      Ric: ["", [Validators.required, ServerValidation]],
      Description: ["", [Validators.required, ServerValidation]],
      PriceHistoryTemplate: [false, [Validators.required, ServerValidation]],
      EndOfDayTemplate: [false, [Validators.required, ServerValidation]],
      IntraDayTemplate: [false, [Validators.required, ServerValidation]],
      IsActive: [false, [Validators.required, ServerValidation]],
      CurrencyID: ["", [Validators.required, ServerValidation]],
      CurrencyDestID: ["", [ServerValidation]],
      // CurveDescriptionID: ["", [Validators.required, ServerValidation]],
      Type: ["", [Validators.required, ServerValidation]],
      TenorDescriptionID: ["", [ServerValidation]],
      SourceApi: ["", [ServerValidation]],
    });
  }

  submit() {
    if (this.addForm.valid) {
      this.configService.Add(this.addForm.value as ForexConfigRicDto).subscribe(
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
