import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import {
  CountryService,
  CurrencyService,
  IssuerService,
  TenorDescriptionService,
} from "../../../../../basic/services/basic.service";
import {
  Country,
  Currency,
  Issuer,
  TenorDescription,
} from "../../../../../common/basic.model";
import {
  CurveTypeMap,
  InternalCurveTypeMap,
} from "../../../../../common/enums.enum";
import { forkJoin } from "rxjs";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { CurveConfigRicDto } from "../../../models/curve-config-ric-dto.model";
import { CurveConfigRic } from "../../../models/curve-config-ric.model";
import { CurveConfigRicService } from "../../../services/curve-config-ric.service";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  config: CurveConfigRic;
  editForm: UntypedFormGroup;
  errors;

  countries: Country[] = [];
  currencies: Currency[] = [];
  issuers: Issuer[] = [];
  tenorDescriptions: TenorDescription[] = [];
  typesMap = CurveTypeMap;
  internalCurveTypeMap = InternalCurveTypeMap;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private curveConfigService: CurveConfigRicService,
    private countryService: CountryService,
    private currencyService: CurrencyService,
    private issuerService: IssuerService,
    private tenorService: TenorDescriptionService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.config = { ...this.data } as CurveConfigRic;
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
    this.editForm = this.fb.group({
      ChainRic: [this.config.ChainRic, [Validators.required, ServerValidation]],
      Name: [this.config?.Name, [Validators.required, ServerValidation]],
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
      IssuerID: [this.config.IssuerID, [Validators.required, ServerValidation]],
      CountryID: [
        this.config.CountryID,
        [Validators.required, ServerValidation],
      ],
      // CurveDescriptionID: ["", [Validators.required, ServerValidation]],
      InternalCurveType: [
        [...this.internalCurveTypeMap].find(
          ([key, val]) => val == this.config.InternalCurveType
        )[0],
        [Validators.required, ServerValidation],
      ],
      Type: [
        [...this.typesMap].find(([key, val]) => val == this.config.Type)[0],
        [Validators.required, ServerValidation],
      ],
      TenorDescriptionID: [this.config.TenorDescriptionID, [ServerValidation]],
    });
  }

  submit() {
    if (this.editForm.valid) {
      this.curveConfigService
        .Edit(this.config.ID, this.editForm.value as CurveConfigRicDto)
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
