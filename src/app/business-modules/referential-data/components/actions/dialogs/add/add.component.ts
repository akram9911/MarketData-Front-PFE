import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import {
  EquityDto,
  EquityDtoDefaultValues,
} from "../../models/search/equity-dto.model";
import {
  EquityClass,
  Currency,
  EquityType,
  StockExchange,
  Sector,
  Issuer,
  Form,
  Frequency,
  QuotationMode,
  AssetClass,
  CentralizingAgent,
  PriceQuotationMode,
  QuantityType,
  Country,
  MaturityCode,
  ValidationStatus,
  MarketType,
  SocieteGestion,
} from "../../../common/models/common-models.model";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { EquityService } from "../../services/equity.service";

import {
  EntityService,
  IssuerService,
  GuarantorService,
  CentralizingAgentService,
} from "../../../entities/services/entity.service";
import { ServerValidation } from "../../../corporate-action/dialogs/add/add.component";
import { STEPPER_GLOBAL_OPTIONS } from "@angular/cdk/stepper";
import { DefaultValuesService } from "../../../configuration/default-values/services/default-values.service";
import { BasicModel } from "../../../common/models/basic-model.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { Tables, TablesMap } from "../../../common/enums/tables.enum";
import { BasicTypeGetterService } from "../../../basic/services/basic-type-getter.service";
import { BasicTypes } from "../../../basic/services/basic-factory";
import { DialogResponse, DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";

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
  _action: EquityDto;

  currencies: Currency[] = [];
  equityClasses: EquityClass[] = [];
  assetClasses: AssetClass[] = [];
  equityTypes: EquityType[] = [];
  issuers: Issuer[] = [];
  centralizingAgents: CentralizingAgent[] = [];
  sectors: Sector[] = [];
  stockExchanges: StockExchange[] = [];
  forms: Form[] = [];
  dividendFrequencies: Frequency[] = [];
  quotationModes: QuotationMode[] = [];

  //new fields lists
  priceQuotationModes: PriceQuotationMode[] = [];
  quantityTypes: QuantityType[] = [];
  countries: Country[] = [];
  maturityCodes: MaturityCode[] = [];
  validationStatuses: ValidationStatus[] = [];
  marketTypes: MarketType[] = [];
  societesGestions: SocieteGestion[] = [];

  _addForm: FormGroup;
  _generalGroup: FormGroup;
  _emissionGroup: FormGroup;
  _cotationGroup: FormGroup;
  _otherGroup: FormGroup;
  errors: any;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _equityService: EquityService,
    private _issuerService: IssuerService,
    private _centralagentService: CentralizingAgentService,
    private _defaultValueService: DefaultValuesService,
    private _basicTypeGetterService: BasicTypeGetterService,
    private _fb: FormBuilder,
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
      Isin: ["", [Validators.required, ServerValidation]],
      Ticker: ["", [Validators.required, ServerValidation]],
      Description: ["", [Validators.required, ServerValidation]],
      AssetClassID: ["", [Validators.required, ServerValidation]],
      EquityClassID: ["", [Validators.required, ServerValidation]],
      EquityTypeID: ["", [Validators.required, ServerValidation]],
      //SectorID: ["", [Validators.required, ServerValidation]],
      IssuerID: ["", [Validators.required, ServerValidation]],
      CurrencyID: ["", [Validators.required, ServerValidation]],
      CentralizingAgentID: ["", [Validators.required, ServerValidation]],
      FormID: ["", [Validators.required, ServerValidation]],
      IsDematerialized: [
        EquityDtoDefaultValues.get("IsDematerialized"),
        [ServerValidation],
      ],
    });
    this._emissionGroup = this._fb.group({
      IntroductionDate: ["", [Validators.required, ServerValidation]],
      InitialFaceValue: [
        EquityDtoDefaultValues.get("InitialFaceValue"),
        [Validators.required, ServerValidation],
      ],
      InitialNumberOfShares: [
        EquityDtoDefaultValues.get("InitialNumberOfShares"),
        [Validators.required, ServerValidation],
      ],
      FirstQuotationDate: ["", [Validators.required, ServerValidation]],
      EntitlementDate: ["", [Validators.required, ServerValidation]],
    });
    this._cotationGroup = this._fb.group({
      Quotation: [EquityDtoDefaultValues.get("Quotation"), [ServerValidation]],
      QuotationModeID: ["", [Validators.required, ServerValidation]],
      StockExchangeID: ["", [Validators.required, ServerValidation]],
      IsDelisted: [
        EquityDtoDefaultValues.get("IsDelisted"),
        [ServerValidation],
      ],
      DelistingDate: ["", [ServerValidation]],
    });
    this._otherGroup = this._fb.group({
      DividendFrequencyID: ["", [Validators.required, ServerValidation]],
      CurrentFaceValue: [
        EquityDtoDefaultValues.get("CurrentFaceValue"),
        [Validators.required, ServerValidation],
      ],
      CurrentFaceValueDate: ["", [Validators.required, ServerValidation]],
      //new fields
      IsPayDevidend: [false, [ServerValidation, Validators.required]],
      IsTaxExemption: [false, [ServerValidation]],
      MaturityDate: [null, [ServerValidation, Validators.required]],
      TradingSize: [, [ServerValidation, Validators.required]],
      IssuePrice: [, [ServerValidation, Validators.required]],
      IssueYield: [, [ServerValidation, Validators.required]],
      DecimalCount: [, [ServerValidation]],
      CusipCode: ["", [ServerValidation, Validators.required]],
      LongName: ["", [ServerValidation]],
      PriceQuotationModeID: [null, [ServerValidation, Validators.required]],
      QuantityTypeID: [null, [ServerValidation, Validators.required]],
      CountryID: [null, [ServerValidation, Validators.required]],
      MaturityCodeID: [null, [ServerValidation]],
      ValidationStatusID: [null, [ServerValidation, Validators.required]],
      MarketTypeID: [null, [ServerValidation]],
      SocieteGestionID: [null, [ServerValidation]],
    });
    this._addForm = this._fb.group({
      general: this._generalGroup,
      emission: this._emissionGroup,
      cotation: this._cotationGroup,
      other: this._otherGroup,
    });

    this._addForm.get("cotation.Quotation").valueChanges.subscribe((v) => {
      if (v) {
        this._addForm.get("cotation.QuotationModeID").enable();
        this._addForm.get("cotation.StockExchangeID").enable();
      } else {
        this._addForm.get("cotation.QuotationModeID").disable();
        this._addForm.get("cotation.StockExchangeID").disable();
      }
    });
    this._addForm.get("cotation.IsDelisted").valueChanges.subscribe((v) => {
      if (v) {
        this._addForm.get("cotation.DelistingDate").enable();
      } else {
        this._addForm.get("cotation.DelistingDate").disable();
      }
    });
  }

  fillLists() {
    this._defaultValueService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          res
            .filter((x) => x.Tables == TablesMap.get(Tables.Equities))
            .map((x) => {
              EquityDtoDefaultValues.set(x.Navfields + "ID", x.DefaultValue);
            });
          this.loadValues();
        },
        (err) => {
          this.loadValues();
        }
      );
  }

  loadValues(): void {
    this._basicTypeGetterService
      .getAll(BasicTypes.EquityClasses)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.equityClasses = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.AssetClasses)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.assetClasses = res;
        this._generalGroup.patchValue({
          AssetClassID: res.filter(
            (x) => x.ShortName == EquityDtoDefaultValues.get("AssetClassID")
          )[0]?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Currencies)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.currencies = res;
        this._generalGroup.patchValue({
          CurrencyID: res.filter(
            (x) => x.ShortName == EquityDtoDefaultValues.get("CurrencyID")
          )[0]?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.EquityTypes)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.equityTypes = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Sectors)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.sectors = res;
      });
    this._issuerService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.issuers = res;
      });
    this._centralagentService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.centralizingAgents = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.StockExchange)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.stockExchanges = res;
        this._cotationGroup.patchValue({
          StockExchangeID: res.filter(
            (x) => x.ShortName == EquityDtoDefaultValues.get("StockExchangeID")
          )[0]?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Forms)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.forms = res;
        this._generalGroup.patchValue({
          FormID: res.filter(
            (x) => x.ShortName == EquityDtoDefaultValues.get("FormID")
          )[0]?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Frequency)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.dividendFrequencies = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.QuotationModes)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.quotationModes = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.PriceQuotationMode)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.priceQuotationModes = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.QuantityType)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.quantityTypes = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Countries)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.countries = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.MaturityCode)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.maturityCodes = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.ValidationStatus)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.validationStatuses = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.MarketType)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.marketTypes = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.SocieteGestion)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.societesGestions = res;
      });
  }

  submit() {
    this._equityService
      .Add(this.getValueFromForm())
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status : DialogResponseStatus.Success
          } as DialogResponse);
        },
        (err) => {
          this.errors = err.message;
          this.matchErrorsWithFormControls();
        }
      );
  }

  getValueFromForm() {
    return new EquityDto({
      Isin: this._addForm.value.general.Isin,
      Ticker: this._addForm.value.general.Ticker,
      Description: this._addForm.value.general.Description,
      AssetClassID: this._addForm.value.general.AssetClassID,
      EquityClassID: this._addForm.value.general.EquityClassID,
      EquityTypeID: this._addForm.value.general.EquityTypeID,
      CurrencyID: this._addForm.value.general.CurrencyID,
      IssuerID: this._addForm.value.general.IssuerID,
      SectorID: this._addForm.value.general.SectorID,
      CentralizingAgentID: this._addForm.value.general.CentralizingAgentID,
      FormID: this._addForm.value.general.FormID,
      IsDematerialized: this._addForm.value.general.IsDematerialized,
      IntroductionDate: SHORTDATE(
        this._addForm.value.emission.IntroductionDate
      ),
      InitialFaceValue: this._addForm.value.emission.InitialFaceValue,
      InitialNumberOfShares: this._addForm.value.emission.InitialNumberOfShares,
      FirstQuotationDate: SHORTDATE(
        this._addForm.value.emission.FirstQuotationDate
      ),
      EntitlementDate: SHORTDATE(this._addForm.value.emission.EntitlementDate),
      Quotation: this._addForm.value.cotation.Quotation,
      QuotationModeID: this._addForm.value.cotation.QuotationModeID,
      StockExchangeID: this._addForm.value.cotation.StockExchangeID,
      IsDelisted: this._addForm.value.cotation.IsDelisted,
      DelistingDate: SHORTDATE(this._addForm.value.cotation.DelistingDate),
      DividendFrequencyID: this._addForm.value.other.DividendFrequencyID,
      CurrentFaceValue: this._addForm.value.other.CurrentFaceValue,
      CurrentFaceValueDate: SHORTDATE(
        this._addForm.value.other.CurrentFaceValueDate
      ),
      //New fields
      IsPayDevidend: this._addForm.value.other.IsPayDevidend,
      IsTaxExemption: this._addForm.value.other.IsTaxExemption,
      MaturityDate: SHORTDATE(this._addForm.value.other.MaturityDate),
      TradingSize: this._addForm.value.other.TradingSize,
      IssuePrice: this._addForm.value.other.IssuePrice,
      IssueYield: this._addForm.value.other.IssueYield,
      DecimalCount: this._addForm.value.other.DecimalCount,
      CusipCode: this._addForm.value.other.CusipCode,
      LongName: this._addForm.value.other.LongName,
      PriceQuotationModeID: this._addForm.value.other.PriceQuotationModeID,
      QuantityTypeID: this._addForm.value.other.QuantityTypeID,
      CountryID: this._addForm.value.other.CountryID,
      MaturityCodeID: this._addForm.value.other.MaturityCodeID,
      ValidationStatusID: this._addForm.value.other.ValidationStatusID,
      MarketTypeID: this._addForm.value.other.MarketTypeID,
      SocieteGestionID: this._addForm.value.other.SocieteGestionID,
    });
  }

  getLabelFromArray(id: number, arr: BasicModel[]): BasicModel {
    return arr.find((x) => x.ID == id);
  }

  matchErrorsWithFormControls() {
    Object.keys(this.errors).map((key) => {
      if (
        [
          "Isin",
          "Ticker",
          "Description",
          "AssetClassID",
          "EquityClassID",
          "EquityTypeID",
          "CurrencyID",
          "IssuerID",
          "SectorID",
          "CentralizingAgentID",
          "FormID",
          "IsDematerialized",
        ].includes(key)
      ) {
        this._generalGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      } else if (
        [
          "IntroductionDate",
          "InitialFaceValue",
          "InitialNumberOfShares",
          "FirstQuotationDate",
          "EntitlementDate",
        ].includes(key)
      ) {
        this._emissionGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      } else if (
        [
          "Quotation",
          "QuotationModeID",
          "StockExchangeID",
          "IsDelisted",
          "DelistingDate",
        ].includes(key)
      ) {
        this._cotationGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      } else if (
        [
          "DividendFrequencyID",
          "CurrentFaceValue",
          "CurrentFaceValueDate",
          "IsPayDevidend",
          "IsTaxExemption",
          "MaturityDate",
          "TradingSize",
          "IssuePrice",
          "IssueYield",
          "DecimalCount",
          "CusipCode",
          "LongName",
          "PriceQuotationModeID",
          "QuantityTypeID",
          "CountryID",
          "MaturityCodeID",
          "ValidationStatusID",
          "MarketTypeID",
          "SocieteGestionID",
        ].includes(key)
      ) {
        this._otherGroup.controls[key].setErrors({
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
