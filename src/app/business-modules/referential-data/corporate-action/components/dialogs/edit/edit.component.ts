import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import {
  SwiftCode,
  CorpActionType,
  CentralizingAgent,
  Currency,
} from "../../../../common/models/common-models.model";
import {
  UntypedFormGroup,
  UntypedFormBuilder,
  Validators,
  UntypedFormControl,
} from "@angular/forms";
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
import { CorporateAction } from "../../../models/corporate-action.model";
import { CorporateActionDto } from "../../../models/search/corporate-action-dto.model";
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
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent extends TerminateComponent implements OnInit {
  _action: CorporateActionDto;

  swiftCodes: SwiftCode[] = [];
  osttypes: CorpActionType[] = [];
  currencies: Currency[] = [];
  centraliseurs: CentralizingAgent[] = [];

  emptyControl: UntypedFormControl = new UntypedFormControl();

  _editForm: UntypedFormGroup;
  _generalGroup: UntypedFormGroup;
  _datesGroup: UntypedFormGroup;
  _priceGroup: UntypedFormGroup;
  errors: any;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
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
    this.patchForm();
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
      ExDate: ["", [ServerValidation]],
      PaymentDate: ["", [Validators.required, ServerValidation]],
      OptionPeriodStart: ["", [ServerValidation]],
      OptionPeriodEnd: ["", [ServerValidation]],
      LastTradingDate: ["", [ServerValidation]],
    });
    this._priceGroup = this._fb.group({
      Price: ["", [ServerValidation]],
      ParityIn: ["", [ServerValidation]],
      ParityOut: ["", [ServerValidation]],
      NewIsin: ["", [ServerValidation]],
      NewName: ["", [ServerValidation]],
      OldName: ["", [ServerValidation]],
    });
    this._editForm = this._fb.group({
      general: this._generalGroup,
      dates: this._datesGroup,
      price: this._priceGroup,
    });
    this.SwiftCodeValueChange();
  }

  patchForm() {
    this._corpService
      .GetById(this.data.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this._generalGroup.patchValue({
            SwiftCodeID: res.SwiftCodeID,
            CorpActionTypeID: res.CorpActionTypeID,
            UnderlyingSecurityIsin: res.UnderlyingSecurityIsin,
            CurrencyID: res.CurrencyID,
            MarketCode: res.MarketCode,
            CentralizingAgentID: res.CentralizingAgentID,
          });

          this._datesGroup.patchValue({
            RecordDate: res.RecordDate,
            ExDate: res.ExDate,
            PaymentDate: res.PaymentDate,
            OptionPeriodStart: res.OptionPeriodStart,
            OptionPeriodEnd: res.OptionPeriodEnd,
            LastTradingDate: res.LastTradingDate,
          });

          this._priceGroup.patchValue({
            Price: res.Price,
            ParityIn: res.ParityIn,
            ParityOut: res.ParityOut,
            NewIsin: res.NewIsin,
            NewName: res.NewName,
            OldName: res.OldName,
          });
        },
        (err) => {}
      );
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
            console.log(swiftRules);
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

              this._editForm.updateValueAndValidity();
            }
          });
      });
  }
  getRequired(b: boolean) {
    return b ? [Validators.required, ServerValidation] : [ServerValidation];
  }

  submit() {
    this._corpService
      .Edit(this.getValueFromForm(), this.data.ID)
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
      SwiftCodeID: this._editForm.value.general.SwiftCodeID,
      CorpActionTypeID: this._editForm.value.general.CorpActionTypeID,
      UnderlyingSecurityIsin:
        this._editForm.value.general.UnderlyingSecurityIsin,
      CurrencyID: this._editForm.value.general.CurrencyID,
      MarketCode: this._editForm.value.general.MarketCode,
      CentralizingAgentID: this._editForm.value.general.CentralizingAgentID,
      RecordDate: SHORTDATE(this._editForm.value.dates.RecordDate),
      ExDate: SHORTDATE(this._editForm.value.dates.ExDate),
      PaymentDate: SHORTDATE(this._editForm.value.dates.PaymentDate),
      OptionPeriodStart: SHORTDATE(
        this._editForm.value.dates.OptionPeriodStart
      ),
      OptionPeriodEnd: SHORTDATE(this._editForm.value.dates.OptionPeriodEnd),
      LastTradingDate: SHORTDATE(this._editForm.value.dates.LastTradingDate),
      Price: this._editForm.value.price.Price,
      ParityIn: this._editForm.value.price.ParityIn,
      ParityOut: this._editForm.value.price.ParityOut,
      NewIsin: this._editForm.value.price.NewIsin,
      NewName: this._editForm.value.price.NewName,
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
