import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import {
  CountryService,
  CurrencyService,
  IssuerService,
  TenorDescriptionService,
} from "projects/MarketData/src/app/basic/services/basic.service";
import {
  Country,
  Currency,
  Issuer,
  TenorDescription,
} from "projects/MarketData/src/app/common/basic.model";
import {
  CurveType,
  CurveTypeMap,
  InternalCurveTypeMap,
} from "projects/MarketData/src/app/common/enums.enum";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import { forkJoin } from "rxjs";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { CurveConfigRicDto } from "../../models/curve-config-ric-dto.model";
import { CurveConfigRicService } from "../../services/curve-config-ric.service";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  addForm: FormGroup;
  errors;

  countries: Country[] = [];
  currencies: Currency[] = [];
  issuers: Issuer[] = [];
  tenorDescriptions: TenorDescription[] = [];
  typesMap = CurveTypeMap;
  internalCurveTypeMap = InternalCurveTypeMap;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private curveConfigService: CurveConfigRicService,
    private countryService: CountryService,
    private currencyService: CurrencyService,
    private issuerService: IssuerService,
    private tenorService: TenorDescriptionService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fillLists();
  }

  fillLists(): void {
    forkJoin([
      this.countryService.getAll(),
      this.currencyService.getAll(),
      this.issuerService.getAll(),
      this.tenorService.getAll(),
    ]).subscribe(
      (res) => {
        this.countries = res[0];
        this.currencies = res[1];
        this.issuers = res[2];
        this.tenorDescriptions = res[3];
      },
      (err) => {
        console.log(err);
      }
    );
  }

  initForm(): void {
    this.addForm = this.fb.group({
      ChainRic: ["", [Validators.required, ServerValidation]],
      Name: ["", [Validators.required, ServerValidation]],
      PriceHistoryTemplate: [false, [Validators.required, ServerValidation]],
      EndOfDayTemplate: [false, [Validators.required, ServerValidation]],
      IntraDayTemplate: [false, [Validators.required, ServerValidation]],
      IsActive: [false, [Validators.required, ServerValidation]],
      CurrencyID: ["", [Validators.required, ServerValidation]],
      CurrencyDestID: ["", [ServerValidation]],
      IssuerID: ["", [Validators.required, ServerValidation]],
      CountryID: ["", [Validators.required, ServerValidation]],
      // CurveDescriptionID: ["", [Validators.required, ServerValidation]],
      InternalCurveType: ["", [Validators.required, ServerValidation]],
      Type: ["", [Validators.required, ServerValidation]],
      TenorDescriptionID: ["", [ServerValidation]],
    });
  }

  submit() {
    if (this.addForm.valid) {
      this.curveConfigService
        .Add(this.addForm.value as CurveConfigRicDto)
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
