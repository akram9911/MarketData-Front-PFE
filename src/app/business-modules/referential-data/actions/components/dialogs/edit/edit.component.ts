import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import {
  EquityDto,
  EquityDtoDefaultValues,
} from "../../../models/search/equity-dto.model";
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
  Depositaire,
} from "../../../../common/models/common-models.model";
import { UntypedFormGroup, UntypedFormBuilder, Validators } from "@angular/forms";
import { MatDialogRef as MatDialogRef, MAT_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/dialog";
import { AddComponent } from "projects/QuantitativeResearch/src/app/emergency-level/dialogs/add/add.component";
import { EquityService } from "../../../services/equity.service";
import {
  EntityService,
  IssuerService,
  CentralizingAgentService,
} from "../../../../entities/services/entity.service";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
import { Equity } from "../../../models/equity.model";
import { BasicModel } from "../../../../common/models/basic-model.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { BasicTypes } from "../../../../basic/services/basic-factory";
import { BasicTypeGetterService } from "../../../../basic/services/basic-type-getter.service";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { BondSubClassService, IndexationsService } from "../../../../basic/services/basic.service";
import { EquityTermSheet } from "../../../models/equity-term-sheet.model";
import { EquityTermsheetService } from "../../../services/equity-termsheet.service";
import * as saveAs from "file-saver";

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
  depositaire: Depositaire[]=[];
  societesGestions: SocieteGestion[] = [];

  //NF v2
  securitySectors: SecuritySector[] = [];
  secteurGestions: SecteurGestion[] = [];
  riskSectors: RiskSecteur[] = [];
  quotationNatures: QuotationNature[] = [];
  indexations: Indexation[] = [];

  depositairesCentral: BasicModel[] = [];

  termSheets: EquityTermSheet[] = [];

  _editForm: UntypedFormGroup;
  _generalGroup: UntypedFormGroup;
  _emissionGroup: UntypedFormGroup;
  _cotationGroup: UntypedFormGroup;
  _otherGroup: UntypedFormGroup;
  errors: any;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _equityService: EquityService,
    private _issuerService: IssuerService,
    private _centralizingAgentService: CentralizingAgentService,
    private _basicTypeGetterService: BasicTypeGetterService,
    private _bondSubClassService : BondSubClassService,
    private _indexationsService : IndexationsService,
    private _termsheetService: EquityTermsheetService,
    private _fb: UntypedFormBuilder,
    private _cdr: ChangeDetectorRef
  ) {
    super();
  }

  ngOnInit() {
    this.selectedEquity = new Equity();
    this.initForm();
    this.patchForm();
    this.fillLists();
    this.CotationValueChange();
    //this._editForm.statusChanges.subscribe(a=>console.log(a));
  }

  CotationValueChange() {
    this._editForm.get('cotation.Quotation').valueChanges.subscribe((quotation) => {
      const quotationModeControl = this._editForm.get('cotation.QuotationModeID');
 
      if (quotation) {
        quotationModeControl.setValidators([Validators.required, ServerValidation]);
      } else {
        quotationModeControl.clearValidators();
      }
 
      quotationModeControl.updateValueAndValidity();
    });
  }

  initForm() {
    this._generalGroup = this._fb.group({
      Isin: ["", [Validators.required, ServerValidation]],
      Ticker: ["", [Validators.required, ServerValidation]],
      Description: ["", [Validators.required, ServerValidation]],
      AssetClassID: ["", [Validators.required, ServerValidation]],
      AssetSubClassID: ["", [Validators.required, ServerValidation]],
      IssuerID: ["", [Validators.required, ServerValidation]],
      CurrencyID: ["", [Validators.required, ServerValidation]],
      CentralizingAgentID: ["", [Validators.required, ServerValidation]],
      FormID: ["", [ServerValidation]],
      IsDematerialized: [false, [ServerValidation]],
    });
    this._emissionGroup = this._fb.group({
      IntroductionDate: ["", [Validators.required, ServerValidation]],
      InitialFaceValue: ["", [Validators.required, ServerValidation]],
      InitialNumberOfShares: ["", [Validators.required, ServerValidation]],
      FirstQuotationDate: ["", [Validators.required, ServerValidation]],
      EntitlementDate: ["", [ServerValidation]],
    });
    this._cotationGroup = this._fb.group({
      Quotation: [false, [ServerValidation]],
      QuotationModeID: ["", [Validators.required, ServerValidation]],
      StockExchangeID: ["", [Validators.required, ServerValidation]],
      IsDelisted: ["", [ServerValidation]],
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
      TradingSize: [, [ServerValidation, Validators.required]],
      IssuePrice: [, [ServerValidation, Validators.required]],
      CusipCode: ["", [ServerValidation]],
      LongName: ["", [ServerValidation]],
      QuantityTypeID: [null, [ServerValidation, Validators.required]],
      CountryID: [null, [ServerValidation, Validators.required]],
      ValidationStatusID: [{ value: null, disabled: true }, [ServerValidation]],
      MarketTypeID: [null, [ServerValidation]],
      DepositaireID: [null, [ServerValidation]],
      //NF v2
      Tick: [null, [ServerValidation]],
      LocalCode: [null, [ServerValidation]],
      SecuritySectorID: [null, [ServerValidation, Validators.required]],
      SecteurGestionID: [null, [ServerValidation]],
      RiskSectorID: [null, [ServerValidation]],
      QuotationNatureID: [null, [ServerValidation, Validators.required]],
      IssueAmount: [null, [ServerValidation, Validators.required]],
      SettleDays: [null, [ServerValidation]],
      FacteurFlottant: [null, [ServerValidation]],
      CapitalisationGlobale: [null, [ServerValidation]],
      CapitalisationCirculation: [null, [ServerValidation]],
      Plafonnement: [null, [ServerValidation]],
      NominalDecimalCount: [null, [ServerValidation]],
      DepositaireCentralID: [, [ServerValidation, Validators.required]],
    });
    this._editForm = this._fb.group({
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
            CusipCode: this.selectedEquity.CusipCode,
            LongName: this.selectedEquity.LongName,
            QuantityTypeID: this.selectedEquity.QuantityTypeID,
            CountryID: this.selectedEquity.CountryID,
            MaturityCodeID: this.selectedEquity.MaturityCodeID,
            ValidationStatusID: this.selectedEquity.ValidationStatusID,
            MarketTypeID: this.selectedEquity.MarketTypeID,
            DepositaireID: this.selectedEquity.DepositaireID,
            SocieteGestionID: this.selectedEquity.SocieteGestionID,
            //NF v2
            Tick: this.selectedEquity.Tick,
            LocalCode: this.selectedEquity.LocalCode,
            SecuritySectorID: this.selectedEquity.SecuritySectorID,
            SecteurGestionID: this.selectedEquity.SecteurGestionID,
            RiskSectorID: this.selectedEquity.RiskSectorID,
            QuotationNatureID: this.selectedEquity.QuotationNatureID,
            IssueAmount: this.selectedEquity.IssueAmount,
            SettleDays: this.selectedEquity.SettleDays,
            FacteurFlottant: this.selectedEquity.FacteurFlottant,
            // NombreTitreEmis: this.selectedEquity.NombreTitreEmis,
            CapitalisationGlobale: this.selectedEquity.CapitalisationGlobale,
            CapitalisationCirculation:
              this.selectedEquity.CapitalisationCirculation,
            Plafonnement: this.selectedEquity.Plafonnement,
            NominalDecimalCount: this.selectedEquity.NominalDecimalCount,
            DepositaireCentralID: this.selectedEquity.DepositaireCentralID
          });

          this._equityService
            .getTermsheets(res.ID)
            .pipe(takeUntil(this._destroyed$))
            .subscribe(
              (res) => {
                this.termSheets = res;
              },
              (err) => {
                this.termSheets = [];
              }
            );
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
    .getAll(BasicTypes.Depositaire)
    .pipe(takeUntil(this._destroyed$))
    .subscribe((res)=>{
      this.depositaire=res;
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
    this._indexationsService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.indexations = res as Indexation[];
      });
      this._basicTypeGetterService
      .getAll(BasicTypes.DepositaireCentral)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.depositairesCentral = res));
  }

  mapTermSheetsWithEquityId(id: number): EquityTermSheet[] {
      return this.termSheets.map(ts => ({
        ...ts,
        EquityID: id 
      }));
    }
  
    // Upload prospectus
    onFileChange(event: any) {
      const files: FileList = event.target.files;
  
      if (files && files.length) {
        Array.from(files).forEach((file: File) => {
          const reader = new FileReader();
          const fileByteArray: number[] = [];
  
          reader.onload = () => {
            const arr = new Uint8Array(reader.result as ArrayBuffer);
            for (let i = 0; i < arr.length; i++) {
              fileByteArray.push(arr[i]);
            }
  
            const termSheet = new EquityTermSheet(fileByteArray);
            termSheet.InformationDocName = file.name;
  
            const alreadyExists = this.termSheets.some(p => p.InformationDocName === file.name);
            if (!alreadyExists) {
              this.termSheets.push(termSheet);
            }
          };
  
          reader.readAsArrayBuffer(file);
        });
      }
    }  
  
    removeTermSheet(index: number) {
      this.termSheets.splice(index, 1);
    }
  
    Download(file, filename) {
      const byteCharacters = atob(file);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray]);
      saveAs(blob, filename);
    }

  submit() {
    this._equityService
      .Edit(this.getValueFromForm(), this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this._termsheetService.UpdateAllByEquity(this.data.element.ID, this.mapTermSheetsWithEquityId(this.data.element.ID)).pipe(takeUntil(this._destroyed$))
            .subscribe(
              (res) => {
                this.dialogRef.close({
                  status: DialogResponseStatus.Success,
                } as DialogResponse);
              },
              (err) => {
                this.errors = err.message;
              }
            );
        },
        (err) => {
          this.errors = err.message;
          this.matchErrorsWithFormControls();
        }
      );
  }

  getValueFromForm() {
    const addFormRawValue = this._editForm.getRawValue();
    if (this.termSheets && this.termSheets.length) {
      const isin = addFormRawValue.general.Isin;
  
      this.termSheets.forEach((ts) => {
        ts.Isin = isin;
      });
    }
    const othersRawValue=this._otherGroup.getRawValue();
    return new EquityDto({
      Isin: this._editForm.value.general.Isin,
      Ticker: this._editForm.value.general.Ticker,
      Description: this._editForm.value.general.Description,
      AssetClassID: this._editForm.value.general.AssetClassID,
      AssetSubClassID: this._editForm.value.general.AssetSubClassID,
      EquityClassID: this._editForm.value.general.EquityClassID,
      EquityTypeID: this._editForm.value.general.EquityTypeID,
      CurrencyID: this._editForm.value.general.CurrencyID,
      IssuerID: this._editForm.value.general.IssuerID,
      SectorID: this._editForm.value.general.SectorID,
      CentralizingAgentID: this._editForm.value.general.CentralizingAgentID,
      FormID: this._editForm.value.general.FormID,
      IsDematerialized: this._editForm.value.general.IsDematerialized,
      IntroductionDate: SHORTDATE(
        this._editForm.value.emission.IntroductionDate
      ),
      InitialFaceValue: this._editForm.value.emission.InitialFaceValue,
      InitialNumberOfShares: this._editForm.value.emission.InitialNumberOfShares,
      FirstQuotationDate: SHORTDATE(
        this._editForm.value.emission.FirstQuotationDate
      ),
      EntitlementDate: SHORTDATE(this._editForm.value.emission.EntitlementDate),
      Quotation: this._editForm.value.cotation.Quotation,
      QuotationModeID: this._editForm.value.cotation.QuotationModeID,
      StockExchangeID: this._editForm.value.cotation.StockExchangeID,
      IsDelisted: this._editForm.value.cotation.IsDelisted,
      DelistingDate: SHORTDATE(this._editForm.value.cotation.DelistingDate),
      DividendFrequencyID: this._editForm.value.other.DividendFrequencyID,
      CurrentFaceValue: this._editForm.value.other.CurrentFaceValue,
      CurrentFaceValueDate: SHORTDATE(
        this._editForm.value.other.CurrentFaceValueDate
      ),
      //New fields
      IsPayDevidend: this._editForm.value.other.IsPayDevidend,
      IsTaxExemption: this._editForm.value.other.IsTaxExemption,
      MaturityDate: SHORTDATE(this._editForm.value.other.MaturityDate),
      TradingSize: this._editForm.value.other.TradingSize,
      IssuePrice: this._editForm.value.other.IssuePrice,
      CusipCode: this._editForm.value.other.CusipCode,
      LongName: this._editForm.value.other.LongName,
      QuantityTypeID: this._editForm.value.other.QuantityTypeID,
      CountryID: this._editForm.value.other.CountryID,
      MaturityCodeID: this._editForm.value.other.MaturityCodeID,
      ValidationStatusID: othersRawValue.ValidationStatusID,
      MarketTypeID: this._editForm.value.other.MarketTypeID,
      DepositaireID: this._editForm.value.other.DepositaireID,
      SocieteGestionID: this._editForm.value.other.SocieteGestionID,

      //NF v2
      Tick: this._editForm.value.other.Tick,
      LocalCode: this._editForm.value.other.LocalCode,
      SecuritySectorID: this._editForm.value.other.SecuritySectorID,
      SecteurGestionID: this._editForm.value.other.SecteurGestionID,
      RiskSectorID: this._editForm.value.other.RiskSectorID,
      QuotationNatureID: this._editForm.value.other.QuotationNatureID,
      IssueAmount: this._editForm.value.other.IssueAmount,
      SettleDays: this._editForm.value.other.SettleDays,
      FacteurFlottant: this._editForm.value.other.FacteurFlottant,
      CapitalisationGlobale: this._editForm.value.other.CapitalisationGlobale,
      CapitalisationCirculation:
        this._editForm.value.other.CapitalisationCirculation,
      Plafonnement: this._editForm.value.other.Plafonnement,
      NominalDecimalCount: this._editForm.value.other.NominalDecimalCount,
      DepositaireCentralID:this._editForm.value.other.DepositaireCentralID,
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
          "CusipCode",
          "LongName",
          "QuantityTypeID",
          "CountryID",
          "MaturityCodeID",
          "ValidationStatusID",
          "MarketTypeID",
          "DepositaireID",
          "SocieteGestionID",
          "Tick",
          "LocalCode",
          "SecuritySectorID",
          "SecteurGestionID",
          "RiskSectorID",
          "QuotationNatureID",
          "IssueAmount",
          "SettleDays",
          "FacteurFlottant",
          "CapitalisationGlobale",
          "CapitalisationCirculation",
          "Plafonnement",
          "NominalDecimalCount",
          "DepositaireCentralID"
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
