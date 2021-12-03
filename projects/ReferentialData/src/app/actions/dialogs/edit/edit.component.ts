import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import { EquityDto } from "../../models/search/equity-dto.model";
import {
  EquityClass,
  AssetClass,
  EquityType,
  Issuer,
  CentralizingAgent,
  Sector,
  StockExchange,
  Frequency,
  QuotationMode,
  Currency,
  Form,
} from "../../../common/models/common-models.model";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { AddComponent } from "projects/QuantitativeResearch/src/app/emergency-level/dialogs/add/add.component";
import { EquityService } from "../../services/equity.service";
import {
  EquityClassesService,
  AssetClassesService,
  CurrenciesService,
  SectorsService,
  EquityTypesService,
  StockExchangeService,
  FormsService,
  FrequencyService,
  QuotationModesService,
} from "../../../basic/services/basic.service";
import {
  EntityService,
  IssuerService,
  CentralizingAgentService,
} from "../../../entities/services/entity.service";
import { ServerValidation } from "../../../corporate-action/dialogs/add/add.component";
import { Equity } from "../../models/equity.model";
import { BasicModel } from "../../../common/models/basic-model.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent extends TerminateComponent implements OnInit {
  selectedEquity: Equity;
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
    private _equityClassesService: EquityClassesService,
    private _assetClassesService: AssetClassesService,
    private _currencyService: CurrenciesService,
    private _sectorService: SectorsService,
    private _equityTypeService: EquityTypesService,
    private _issuerService: IssuerService,
    private _centralizingAgentService: CentralizingAgentService,
    private _stockEService: StockExchangeService,
    private _formService: FormsService,
    private _frequencyService: FrequencyService,
    private _quotationService: QuotationModesService,
    private _fb: FormBuilder,
    private _cdr: ChangeDetectorRef
  ) {
    super();
  }

  ngOnInit() {
    this.initForm();
    this.patchForm();
    this.fillLists();
  }

  initForm() {
    this._generalGroup = this._fb.group({
      Isin: ["", [Validators.required, ServerValidation]],
      Ticker: ["", [Validators.required, ServerValidation]],
      Description: ["", [Validators.required, ServerValidation]],
      AssetClassID: ["", [Validators.required, ServerValidation]],
      EquityClassID: ["", [Validators.required, ServerValidation]],
      EquityTypeID: ["", [Validators.required, ServerValidation]],
      SectorID: ["", [Validators.required, ServerValidation]],
      IssuerID: ["", [Validators.required, ServerValidation]],
      CurrencyID: ["", [Validators.required, ServerValidation]],
      CentralizingAgentID: ["", [Validators.required, ServerValidation]],
      FormID: ["", [Validators.required, ServerValidation]],
      IsDematerialized: ["", [ServerValidation]],
    });
    this._emissionGroup = this._fb.group({
      IntroductionDate: ["", [Validators.required, ServerValidation]],
      InitialFaceValue: ["", [Validators.required, ServerValidation]],
      InitialNumberOfShares: ["", [Validators.required, ServerValidation]],
      FirstQuotationDate: ["", [Validators.required, ServerValidation]],
      EntitlementDate: ["", [Validators.required, ServerValidation]],
    });
    this._cotationGroup = this._fb.group({
      Quotation: ["", [ServerValidation]],
      QuotationModeID: ["", [Validators.required, ServerValidation]],
      StockExchangeID: ["", [Validators.required, ServerValidation]],
      IsDelisted: ["", [ServerValidation]],
      DelistingDate: ["", [ServerValidation]],
    });
    this._otherGroup = this._fb.group({
      DividendFrequencyID: ["", [Validators.required, ServerValidation]],
      CurrentFaceValue: ["", [Validators.required, ServerValidation]],
      CurrentFaceValueDate: ["", [Validators.required, ServerValidation]],
    });
    this._addForm = this._fb.group({
      general: this._generalGroup,
      emission: this._emissionGroup,
      cotation: this._cotationGroup,
      other: this._otherGroup,
    });
  }

  patchForm() {
    this._equityService
      .GetById(this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.selectedEquity = res;
          this._generalGroup.patchValue({
            Isin: this.selectedEquity.Isin,
            Ticker: this.selectedEquity.Ticker,
            Description: this.selectedEquity.Description,
            AssetClassID: this.selectedEquity.AssetClassID,
            EquityClassID: this.selectedEquity.EquityClassID,
            EquityTypeID: this.selectedEquity.EquityTypeID,
            SectorID: this.selectedEquity.SectorID,
            IssuerID: this.selectedEquity.IssuerID,
            CurrencyID: this.selectedEquity.CurrencyID,
            CentralizingAgentID: this.selectedEquity.CentralizingAgentID,
            FormID: this.selectedEquity.FormID,
            IsDematerialized: this.selectedEquity.IsDematerialized,
          });

          this._emissionGroup.patchValue({
            IntroductionDate: this.selectedEquity.IntroductionDate,
            InitialFaceValue: this.selectedEquity.InitialFaceValue,
            InitialNumberOfShares: this.selectedEquity.InitialNumberOfShares,
            FirstQuotationDate: this.selectedEquity.FirstQuotationDate,
            EntitlementDate: this.selectedEquity.EntitlementDate,
          });

          this._cotationGroup.patchValue({
            Quotation: this.selectedEquity.Quotation,
            QuotationModeID: this.selectedEquity.QuotationModeID,
            StockExchangeID: this.selectedEquity.StockExchangeID,
            IsDelisted: this.selectedEquity.IsDelisted,
            DelistingDate: this.selectedEquity.DelistingDate,
          });

          this._otherGroup.patchValue({
            DividendFrequencyID: this.selectedEquity.DividendFrequencyID,
            CurrentFaceValue: this.selectedEquity.CurrentFaceValue,
            CurrentFaceValueDate: this.selectedEquity.CurrentFaceValueDate,
          });
        },
        (err) => {
          // ERROR MANAGEMENT
        }
      );
  }

  fillLists() {
    this._equityClassesService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.equityClasses = res;
      });
    this._assetClassesService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.assetClasses = res;
      });

    this._currencyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.currencies = res;
      });

    this._equityTypeService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.equityTypes = res;
      });
    this._sectorService
      .getAll()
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
    this._centralizingAgentService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.centralizingAgents = res;
      });
    this._stockEService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.stockExchanges = res;
      });
    this._formService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.forms = res;
      });
    this._frequencyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.dividendFrequencies = res;
      });
    this._quotationService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.quotationModes = res;
      });
  }

  submit() {
    this._equityService
      .Edit(this.getValueFromForm(), this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close(1);
        },
        (err) => {
          this.errors = err;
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
