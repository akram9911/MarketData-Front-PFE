import {
  Component,
  OnInit,
  Inject,
  ViewChild,
  ChangeDetectorRef,
} from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { CorporateActionService } from "../../../services/corporate-action.service";
import {
  SwiftCodesService,
  CorpActionTypesService,
  CurrenciesService,
} from "../../../../basic/services/basic.service";
import {
  EntityService,
  CentralizingAgentService,
} from "../../../../entities/services/entity.service";
import {
  SwiftCode,
  CorpActionType,
  Currency,
  CentralizingAgent,
} from "../../../../common/models/common-models.model";
import { CorporateActionDto } from "../../../models/search/corporate-action-dto.model";
import {
  UntypedFormGroup,
  UntypedFormControl,
  UntypedFormBuilder,
  AbstractControl,
} from "@angular/forms";
import { Validators } from "@angular/forms";
import { STEPPER_GLOBAL_OPTIONS } from "@angular/cdk/stepper";
import { RequiredFieldsService } from "../../../../configuration/required-fields/services/required-fields.service";
import { RequiredFields } from "../../../../configuration/required-fields/models/required-fields.model";
import { BasicModel } from "../../../../common/models/basic-model.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
  providers: [
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: { showError: true },
    },
  ],
})
export class AddComponent extends TerminateComponent implements OnInit {
  _action: CorporateActionDto;

  emptyControl: UntypedFormControl = new UntypedFormControl();

  swiftCodes: SwiftCode[] = [];
  osttypes: CorpActionType[] = [];
  currencies: Currency[] = [];
  centraliseurs: CentralizingAgent[] = [];

  _addForm: UntypedFormGroup;
  _generalGroup: UntypedFormGroup;
  _datesGroup: UntypedFormGroup;
  _priceGroup: UntypedFormGroup;
  errors: any;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _corpService: CorporateActionService,
    private _swiftService: SwiftCodesService,
    private _ostService: CorpActionTypesService,
    private _currencyService: CurrenciesService,
    private _centralizingAgentService: CentralizingAgentService,
    private _requiredFieldService: RequiredFieldsService,
    private _fb: UntypedFormBuilder,
    private _cdr: ChangeDetectorRef
  ) {
    super();
  }

  ngOnInit() {
    this.initForms();
    this.fillLists();
  }

  initForms() {
    this._generalGroup = this._fb.group({
      SwiftCodeID: ["", [Validators.required, ServerValidation]],
      CorpActionTypeID: ["", [Validators.required, ServerValidation]],
      UnderlyingSecurityIsin: ["", [Validators.required, ServerValidation]],
      CurrencyID: ["", [Validators.required, ServerValidation]],
      MarketCode: ["", [Validators.required, ServerValidation]],
      CentralizingAgentID: ["", [Validators.required, ServerValidation]],
    });
    this._datesGroup = this._fb.group({
      RecordDate: ["", [Validators.required, ServerValidation]],
      ExDate: ["", [, ServerValidation]],
      PaymentDate: ["", [Validators.required, ServerValidation]],
      OptionPeriodStart: ["", [ServerValidation]],
      OptionPeriodEnd: ["", [ServerValidation]],
      LastTradingDate: ["", [ServerValidation]],
    });
    this._priceGroup = this._fb.group({
      Price: [0, [ServerValidation]],
      ParityIn: [0, [ServerValidation]],
      ParityOut: [0, [ServerValidation]],
      NewIsin: ["", [ServerValidation]],
      NewName: ["", [ServerValidation]],
      OldName: ["", [ServerValidation]],
    });
    this._addForm = this._fb.group({
      general: this._generalGroup,
      dates: this._datesGroup,
      price: this._priceGroup,
    });
    this.SwiftCodeValueChange();
  }

  SwiftCodeValueChange() {
    this._generalGroup
      .get("SwiftCodeID")
      .valueChanges.subscribe((SwiftCode) => {
        this._requiredFieldService
          .GetAll()
          .pipe(takeUntil(this._destroyed$))
          .subscribe((res) => {
            const swiftRules: RequiredFields = res.filter(
              (x) => x.SwiftCodeID == SwiftCode
            )[0];
            if (swiftRules) {
              this._datesGroup
                .get("ExDate")
                .setValidators(this.getRequired(swiftRules.ExDate));
              this._datesGroup
                .get("OptionPeriodStart")
                .setValidators(this.getRequired(swiftRules.OptionPeriodStart));
              this._datesGroup
                .get("OptionPeriodEnd")
                .setValidators(this.getRequired(swiftRules.OptionPeriodEnd));
              this._datesGroup
                .get("LastTradingDate")
                .setValidators(this.getRequired(swiftRules.LastTradingDate));

              this._priceGroup
                .get("Price")
                .setValidators(this.getRequired(swiftRules.Price));
              this._priceGroup
                .get("ParityIn")
                .setValidators(this.getRequired(swiftRules.ParityIn));
              this._priceGroup
                .get("ParityOut")
                .setValidators(this.getRequired(swiftRules.ParityOut));
              this._priceGroup
                .get("NewName")
                .setValidators(this.getRequired(swiftRules.NewName));
              this._priceGroup
                .get("OldName")
                .setValidators(this.getRequired(swiftRules.OldName));
              this._priceGroup
                .get("NewIsin")
                .setValidators(this.getRequired(swiftRules.NewIsin));

              this._addForm.updateValueAndValidity();
            }
          });
      });
  }
  // TODO : add in common helpers
  getRequired(b: boolean) {
    return b ? [Validators.required, ServerValidation] : [ServerValidation];
  }

  fillLists() {
    this._swiftService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.swiftCodes = res;
      });
    this._currencyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.currencies = res;
      });
    this._ostService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.osttypes = res;
      });
    this._centralizingAgentService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.centraliseurs = res;
      });
  }

  submit() {
    this._corpService
      .Add(this.getValueFromForm())
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
          } as DialogResponse);
        },
        (err) => {
          this.errors = err;
          this.matchErrorsWithFormControls();
        }
      );
  }

  getValueFromForm() {
    return new CorporateActionDto({
      SwiftCodeID: this._addForm.value.general.SwiftCodeID,
      CorpActionTypeID: this._addForm.value.general.CorpActionTypeID,
      UnderlyingSecurityIsin:
        this._addForm.value.general.UnderlyingSecurityIsin,
      CurrencyID: this._addForm.value.general.CurrencyID,
      MarketCode: this._addForm.value.general.MarketCode,
      CentralizingAgentID: this._addForm.value.general.CentralizingAgentID,
      RecordDate: SHORTDATE(this._addForm.value.dates.RecordDate),
      ExDate: SHORTDATE(this._addForm.value.dates.ExDate),
      PaymentDate: SHORTDATE(this._addForm.value.dates.PaymentDate),
      OptionPeriodStart: SHORTDATE(this._addForm.value.dates.OptionPeriodStart),
      OptionPeriodEnd: SHORTDATE(this._addForm.value.dates.OptionPeriodEnd),
      LastTradingDate: SHORTDATE(this._addForm.value.dates.LastTradingDate),
      Price: this._addForm.value.price.Price,
      ParityIn: this._addForm.value.price.ParityIn,
      ParityOut: this._addForm.value.price.ParityOut,
      NewIsin: this._addForm.value.price.NewIsin,
      NewName: this._addForm.value.price.NewName,
    });
  }

  getLabelFromArray(id: number, arr: BasicModel[]): BasicModel {
    return arr.find((x) => x.ID == id);
  }

  matchErrorsWithFormControls() {
    Object.keys(this.errors).map((key) => {
      if (
        [
          "SwiftCodeID",
          "CorpActionTypeID",
          "UnderlyingSecurityIsin",
          "CurrencyID",
          "MarketCode",
          "CentralizingAgentID",
        ].includes(key)
      ) {
        this._generalGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      } else if (
        [
          "RecordDate",
          "ExDate",
          "PaymentDate",
          "OptionPeriodStart",
          "OptionPeriodEnd",
          "LastTradingDate",
        ].includes(key)
      ) {
        this._datesGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      } else if (
        ["Price", "ParityIn", "ParityOut", "NewIsin", "NewName"].includes(key)
      ) {
        this._priceGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      }
    });
    this._cdr.detectChanges();
  }

  onNoClick() {
    this.dialogRef.close();
  }

  flattenErrors(obj) {
    return Object.keys(obj).map((x) => obj[x]);
  }
}
