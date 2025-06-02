import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import {
  EquityDto,
  EquityDtoDefaultValues,
} from "../../../models/search/equity-dto.model";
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
  QuantityType,
  Country,
  MaturityCode,
  ValidationStatus,
  MarketType,
  SocieteGestion,
  QuotationNature,
  RiskSecteur,
  SecteurGestion,
  SecuritySector,
  BondSubClass,
  Depositaire,
} from "../../../../common/models/common-models.model";
import { UntypedFormGroup, UntypedFormBuilder, Validators } from "@angular/forms";
import { MatDialogRef as MatDialogRef, MAT_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/dialog";
import { EquityService } from "../../../services/equity.service";

import {
  EntityService,
  IssuerService,
  GuarantorService,
  CentralizingAgentService,
} from "../../../../entities/services/entity.service";
import { STEPPER_GLOBAL_OPTIONS } from "@angular/cdk/stepper";
import { DefaultValuesService } from "../../../../configuration/default-values/services/default-values.service";
import { BasicModel } from "../../../../common/models/basic-model.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { Tables, TablesMap } from "../../../../common/enums/tables.enum";
import { BasicTypeGetterService } from "../../../../basic/services/basic-type-getter.service";
import { BasicTypes } from "../../../../basic/services/basic-factory";
import { DialogResponse, DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
import { BondSubClassService } from "../../../../basic/services/basic.service";
import { EquityTermsheetService } from "../../../services/equity-termsheet.service";
import { EquityTermSheet } from "../../../models/equity-term-sheet.model";
import { Equity } from "../../../models/equity.model";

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
  quantityTypes: QuantityType[] = [];
  countries: Country[] = [];
  maturityCodes: MaturityCode[] = [];
  validationStatuses: ValidationStatus[] = [];
  marketTypes: MarketType[] = [];
  depositaire: Depositaire[] = [];
  societesGestions: SocieteGestion[] = [];

  //NF v2
  securitySectors: SecuritySector[] = [];
  secteurGestions: SecteurGestion[] = [];
  riskSectors: RiskSecteur[] = [];
  quotationNatures: QuotationNature[] = [];
  assetSubClasses: BondSubClass[] = [];

  depositairesCentral: BasicModel[] = [];

  _addForm: UntypedFormGroup;
  _generalGroup: UntypedFormGroup;
  _emissionGroup: UntypedFormGroup;
  _cotationGroup: UntypedFormGroup;
  _otherGroup: UntypedFormGroup;
  errors: any;

  // submit Equity
    createdFlag = false;
    createdEquity: Equity;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _equityService: EquityService,
    private _issuerService: IssuerService,
    private _centralagentService: CentralizingAgentService,
    private _defaultValueService: DefaultValuesService,
    private _basicTypeGetterService: BasicTypeGetterService,
    private _bondSubClassService : BondSubClassService,
    private _termsheetService: EquityTermsheetService,
    private _fb: UntypedFormBuilder,
    private _cdr: ChangeDetectorRef
  ) {
    super();
  }

  ngOnInit() {
    this.initForms();
    this.fillLists();
    this.CotationValueChange(); 
  }

  CotationValueChange() {
    this._addForm.get('cotation.Quotation').valueChanges.subscribe((quotation) => {
      const quotationModeControl = this._addForm.get('cotation.QuotationModeID');
 
      if (quotation) {
        quotationModeControl.setValidators([Validators.required, ServerValidation]);
      } else {
        quotationModeControl.clearValidators();
      }
 
      quotationModeControl.updateValueAndValidity();
    });
  }
  initForms() {
    this._generalGroup = this._fb.group({
      Isin: ["", [Validators.required, ServerValidation]],
      Ticker: ["", [Validators.required, ServerValidation]],
      Description: ["", [Validators.required, ServerValidation]],
      // AssetClassID: ["", [Validators.required, ServerValidation]],
      AssetSubClassID: ["", [Validators.required, ServerValidation]],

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
      EntitlementDate: ["", [ServerValidation]],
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
      DividendFrequencyID: ["ANNUEL", [Validators.required, ServerValidation]],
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
      DepositaireID:[null, [ServerValidation]],
      //NF v2
      Tick: [100, [ServerValidation]],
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
    this._addForm = this._fb.group({
      general: this._generalGroup,
      emission: this._emissionGroup,
      cotation: this._cotationGroup,
      other: this._otherGroup,
    });
/*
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
    }); */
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
    // this._basicTypeGetterService
    //   .getAll(BasicTypes.AssetClasses)
    //   .pipe(takeUntil(this._destroyed$))
    //   .subscribe((res) => {
    //     this.assetClasses = res;
    //     this._generalGroup.patchValue({
    //       AssetClassID: res.filter(
    //         (x) => x.ShortName == EquityDtoDefaultValues.get("AssetClassID")
    //       )[0]?.ID,
    //     });
    //   });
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
        this._otherGroup.patchValue({
          ValidationStatusID: this.validationStatuses.find(
            (x) => x.ShortName == EquityDtoDefaultValues.get("ValidationStatusID")
          )?.ID,
        });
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
      this.depositaire = res;
    })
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
      .getAll(BasicTypes.DepositaireCentral)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.depositairesCentral = res));

  }

  mapProspectusesWithEquityId(id: number): EquityTermSheet[] {
    return this.prospectuses.map(prospectus => ({
      ...prospectus,
      EquityID: id
    }));
  }

  prospectuses: EquityTermSheet[] = [];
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

          const alreadyExists = this.prospectuses.some(p => p.InformationDocName === file.name);
          if (!alreadyExists) {
            this.prospectuses.push(termSheet);
          }
        };

        reader.readAsArrayBuffer(file);
      });
    }
  }

  submit() {
    this._equityService
      .Add(this.getValueFromForm())
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.createdEquity = res;
          this._termsheetService.AddItems(
            this.mapProspectusesWithEquityId(this.createdEquity.ID)
          ).pipe(takeUntil(this._destroyed$))
          .subscribe(
              (res) => {
                this.createdFlag = true;
                this.errors = null;
              },
              (err) => {
                this.errors = err.message;
              }
          );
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
    //  return new EquityDto(flattenObject(this._addForm.value))
    const addFormRawValue = this._addForm.getRawValue();
    if (this.prospectuses && this.prospectuses.length) {
      const isin = addFormRawValue.general.Isin;
  
      this.prospectuses.forEach((prospectus) => {
        prospectus.Isin = isin;
      });
    }
    const othersRawValue=this._otherGroup.getRawValue();
    return new EquityDto({
      Isin: this._addForm.value.general.Isin,
      Ticker: this._addForm.value.general.Ticker,
      Description: this._addForm.value.general.Description,
      // AssetClassID: this._addForm.value.general.AssetClassID,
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
      EquityTermSheets: this.prospectuses,
      //New fields
      IsPayDevidend: this._addForm.value.other.IsPayDevidend,
      IsTaxExemption: this._addForm.value.other.IsTaxExemption,
      MaturityDate: SHORTDATE(this._addForm.value.other.MaturityDate),
      TradingSize: this._addForm.value.other.TradingSize,
      IssuePrice: this._addForm.value.other.IssuePrice,
      CusipCode: this._addForm.value.other.CusipCode,
      LongName: this._addForm.value.other.LongName,
      QuantityTypeID: this._addForm.value.other.QuantityTypeID,
      CountryID: this._addForm.value.other.CountryID,
      MaturityCodeID: this._addForm.value.other.MaturityCodeID,
      ValidationStatusID: othersRawValue.ValidationStatusID,///
      MarketTypeID: this._addForm.value.other.MarketTypeID,
      DepositaireID: this._addForm.value.other.DepositaireID,
      SocieteGestionID: this._addForm.value.other.SocieteGestionID,

      //NF v2
      Tick: this._addForm.value.other.Tick,
      LocalCode: this._addForm.value.other.LocalCode,
      SecuritySectorID: this._addForm.value.other.SecuritySectorID,
      SecteurGestionID: this._addForm.value.other.SecteurGestionID,
      RiskSectorID: this._addForm.value.other.RiskSectorID,
      QuotationNatureID: this._addForm.value.other.QuotationNatureID,
      IssueAmount: this._addForm.value.other.IssueAmount,
      SettleDays: this._addForm.value.other.SettleDays,
      FacteurFlottant: this._addForm.value.other.FacteurFlottant,
      CapitalisationGlobale: this._addForm.value.other.CapitalisationGlobale,
      CapitalisationCirculation:
        this._addForm.value.other.CapitalisationCirculation,
      Plafonnement: this._addForm.value.other.Plafonnement,
      DepositaireCentralID:this._addForm.value.other.DepositaireCentralID,
      NominalDecimalCount : this._addForm.value.NominalDecimalCount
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
          // "AssetClassID",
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
