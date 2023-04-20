import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import {
  EquityDto,
  EquityDtoDefaultValues,
} from "../../models/search/equity-dto.model";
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
  Country,
  MarketType,
  MaturityCode,
  QuantityType,
  SocieteGestion,
  ValidationStatus,
  SecuritySector,
  SecteurGestion,
  RiskSecteur,
  QuotationNature,
  BondSubClass,
  Indexation,
} from "../../../common/models/common-models.model";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { AddComponent } from "projects/QuantitativeResearch/src/app/emergency-level/dialogs/add/add.component";
import { EquityService } from "../../services/equity.service";
import {
  EntityService,
  IssuerService,
  CentralizingAgentService,
} from "../../../entities/services/entity.service";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
import { Equity } from "../../models/equity.model";
import { BasicModel } from "../../../common/models/basic-model.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { BasicTypes } from "../../../basic/services/basic-factory";
import { BasicTypeGetterService } from "../../../basic/services/basic-type-getter.service";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { BondSubClassService } from "../../../basic/services/basic.service";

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
  assetSubClasses: BondSubClass[] = [];

  //new fields lists
  quantityTypes: QuantityType[] = [];
  countries: Country[] = [];
  maturityCodes: MaturityCode[] = [];
  validationStatuses: ValidationStatus[] = [];
  marketTypes: MarketType[] = [];
  societesGestions: SocieteGestion[] = [];

  //NF v2
  securitySectors: SecuritySector[] = [];
  secteurGestions: SecteurGestion[] = [];
  riskSectors: RiskSecteur[] = [];
  quotationNatures: QuotationNature[] = [];
  indexations: Indexation[] = [];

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
    private _centralizingAgentService: CentralizingAgentService,
    private _basicTypeGetterService: BasicTypeGetterService,
    private _bondSubClassService : BondSubClassService,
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
      AssetSubClassID: ["", [ ServerValidation]],
      EquityClassID: ["", [Validators.required, ServerValidation]],
      EquityTypeID: ["", [Validators.required, ServerValidation]],
      //SectorID: ["", [Validators.required, ServerValidation]],
      IssuerID: ["", [Validators.required, ServerValidation]],
      CurrencyID: ["", [Validators.required, ServerValidation]],
      CentralizingAgentID: ["", [Validators.required, ServerValidation]],
      FormID: ["", [ServerValidation]],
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
      //NF v1
      DividendFrequencyID: ["", [Validators.required, ServerValidation]],
      CurrentFaceValue: ["", [Validators.required, ServerValidation]],
      CurrentFaceValueDate: ["", [Validators.required, ServerValidation]],
      IsPayDevidend: [false, [ServerValidation, Validators.required]],
      IsTaxExemption: [false, [ServerValidation]],
      MaturityDate: [null, [ServerValidation, Validators.required]],
      TradingSize: [, [ServerValidation, Validators.required]],
      IssuePrice: [, [ServerValidation, Validators.required]],
      IssueYield: [, [ServerValidation, Validators.required]],
      CusipCode: ["", [ServerValidation, Validators.required]],
      LongName: ["", [ServerValidation]],
      QuantityTypeID: [null, [ServerValidation, Validators.required]],
      CountryID: [null, [ServerValidation, Validators.required]],
      MaturityCodeID: [null, [ServerValidation]],
      ValidationStatusID: [null, [ServerValidation, Validators.required]],
      MarketTypeID: [null, [ServerValidation]],
      SocieteGestionID: [null, [ServerValidation]],
      //NF v2
      Tick: [null, [ServerValidation]],
      LocalCode: [null, [ServerValidation]],
      SecuritySectorID: [null, [ServerValidation, Validators.required]],
      SecteurGestionID: [null, [ServerValidation]],
      RiskSectorID: [null, [ServerValidation]],
      IsSubordonne: [null, [ServerValidation, Validators.required]],
      QuotationNatureID: [null, [ServerValidation, Validators.required]],
      IssueAmount: [null, [ServerValidation, Validators.required]],
      SettleDays: [null, [ServerValidation]],
      FacteurFlottant: [null, [ServerValidation]],
      NombreTitreEmis: [null, [ServerValidation]],
      CapitalisationGlobale: [null, [ServerValidation]],
      CapitalisationCirculation: [null, [ServerValidation]],
      Plafonnement: [null, [ServerValidation]],
      IsIndex: [null, [ServerValidation]],
      IndexationRateID: [null, [ServerValidation]],
      NominalDecimalCount: [null, [ServerValidation]],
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
            AssetSubClassID: this.selectedEquity.AssetSubClassID,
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
            IsPayDevidend: this.selectedEquity.IsPayDevidend,
            IsTaxExemption: this.selectedEquity.IsTaxExemption,
            MaturityDate: this.selectedEquity.MaturityDate,
            TradingSize: this.selectedEquity.TradingSize,
            IssuePrice: this.selectedEquity.IssuePrice,
            IssueYield: this.selectedEquity.IssueYield,
            CusipCode: this.selectedEquity.CusipCode,
            LongName: this.selectedEquity.LongName,
            QuantityTypeID: this.selectedEquity.QuantityTypeID,
            CountryID: this.selectedEquity.CountryID,
            MaturityCodeID: this.selectedEquity.MaturityCodeID,
            ValidationStatusID: this.selectedEquity.ValidationStatusID,
            MarketTypeID: this.selectedEquity.MarketTypeID,
            SocieteGestionID: this.selectedEquity.SocieteGestionID,
            //NF v2
            Tick: this.selectedEquity.Tick,
            LocalCode: this.selectedEquity.LocalCode,
            SecuritySectorID: this.selectedEquity.SecuritySectorID,
            SecteurGestionID: this.selectedEquity.SecteurGestionID,
            RiskSectorID: this.selectedEquity.RiskSectorID,
            IsSubordonne: this.selectedEquity.IsSubordonne,
            QuotationNatureID: this.selectedEquity.QuotationNatureID,
            IssueAmount: this.selectedEquity.IssueAmount,
            SettleDays: this.selectedEquity.SettleDays,
            FacteurFlottant: this.selectedEquity.FacteurFlottant,
            NombreTitreEmis: this.selectedEquity.NombreTitreEmis,
            CapitalisationGlobale: this.selectedEquity.CapitalisationGlobale,
            CapitalisationCirculation:
              this.selectedEquity.CapitalisationCirculation,
            Plafonnement: this.selectedEquity.Plafonnement,
            IsIndex: this.selectedEquity.IsIndex,
            IndexationRateID: this.selectedEquity.IndexationRateID,
            NominalDecimalCount: this.selectedEquity.NominalDecimalCount,
          });
        },
        (err) => {
          // ERROR MANAGEMENT
        }
      );
  }

  fillLists(): void {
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
    this._centralizingAgentService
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

    this._basicTypeGetterService
      .getAll(BasicTypes.SecuritySector)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.securitySectors = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.SecteurGestion)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.secteurGestions = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.RiskSecteur)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.riskSectors = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.QuotationNature)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.quotationNatures = res;
      });
    this._bondSubClassService.getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.assetSubClasses = (res as BondSubClass[]).filter(x => x.Category == 'Equity');
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Indexations)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.indexations = res;
      });
  }

  submit() {
    this._equityService
      .Edit(this.getValueFromForm(), this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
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
      AssetSubClassID: this._addForm.value.general.AssetSubClassID,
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
      CusipCode: this._addForm.value.other.CusipCode,
      LongName: this._addForm.value.other.LongName,
      QuantityTypeID: this._addForm.value.other.QuantityTypeID,
      CountryID: this._addForm.value.other.CountryID,
      MaturityCodeID: this._addForm.value.other.MaturityCodeID,
      ValidationStatusID: this._addForm.value.other.ValidationStatusID,
      MarketTypeID: this._addForm.value.other.MarketTypeID,
      SocieteGestionID: this._addForm.value.other.SocieteGestionID,

      //NF v2
      Tick: this._addForm.value.other.Tick,
      LocalCode: this._addForm.value.other.LocalCode,
      SecuritySectorID: this._addForm.value.other.SecuritySectorID,
      SecteurGestionID: this._addForm.value.other.SecteurGestionID,
      RiskSectorID: this._addForm.value.other.RiskSectorID,
      IsSubordonne: this._addForm.value.other.IsSubordonne,
      QuotationNatureID: this._addForm.value.other.QuotationNatureID,
      IssueAmount: this._addForm.value.other.IssueAmount,
      SettleDays: this._addForm.value.other.SettleDays,
      FacteurFlottant: this._addForm.value.other.FacteurFlottant,
      NombreTitreEmis: this._addForm.value.other.NombreTitreEmis,
      CapitalisationGlobale: this._addForm.value.other.CapitalisationGlobale,
      CapitalisationCirculation:
        this._addForm.value.other.CapitalisationCirculation,
      Plafonnement: this._addForm.value.other.Plafonnement,
      IsIndex: this._addForm.value.other.IsIndex,
      IndexationRateID: this._addForm.value.other.IndexationRateID,
      NominalDecimalCount: this._addForm.value.other.NominalDecimalCount,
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
          "AssetSubClassID",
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
          "CusipCode",
          "LongName",
          "QuantityTypeID",
          "CountryID",
          "MaturityCodeID",
          "ValidationStatusID",
          "MarketTypeID",
          "SocieteGestionID",
          "Tick",
          "LocalCode",
          "SecuritySectorID",
          "SecteurGestionID",
          "RiskSectorID",
          "IsSubordonne",
          "QuotationNatureID",
          "IssueAmount",
          "SettleDays",
          "FacteurFlottant",
          "NombreTitreEmis",
          "CapitalisationGlobale",
          "CapitalisationCirculation",
          "Plafonnement",
          "IsIndex",
          "IndexationRateID",
          "NominalDecimalCount",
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
