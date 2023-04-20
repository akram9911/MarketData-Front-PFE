import {
  Component,
  OnInit,
  Inject,
  ChangeDetectorRef,
  ViewChild,
} from "@angular/core";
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
  Indexation,
  City,
  OpcvmFundType,
  QuotationType,
} from "../../../common/models/common-models.model";
import { FormGroup, FormBuilder, Validators, FormArray } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

import {
  EntityService,
  IssuerService,
  GuarantorService,
  CentralizingAgentService,
} from "../../../entities/services/entity.service";
import { STEPPER_GLOBAL_OPTIONS } from "@angular/cdk/stepper";
import { DefaultValuesService } from "../../../configuration/default-values/services/default-values.service";
import { BasicModel } from "../../../common/models/basic-model.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { Tables, TablesMap } from "../../../common/enums/tables.enum";
import { BasicTypeGetterService } from "../../../basic/services/basic-type-getter.service";
import { BasicTypes } from "../../../basic/services/basic-factory";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
import { OpcvmCompositionDto, OpcvmDto } from "../../models/opcvm-dto.model";
import { OpcvmService } from "../../services/opcvm.service";
import {
  Opcvm,
  OpcvmComposition,
  OpcvmCompositionType,
  OpcvmCompositionTypeMap,
  OpcvmCompositionTypeReverseMap,
} from "../../models/opcvm.model";
import { forkJoin, Observable } from "rxjs";
import { OpcvmCompositionService } from "../../services/opcvm-composition.service";
import { BondSubClassService } from "../../../basic/services/basic.service";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
  providers: [
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: { showError: true },
    },
  ],
})
export class EditComponent extends TerminateComponent implements OnInit {
  _opcvm: OpcvmDto;
  editedOpcvm: Opcvm;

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
  quantityTypes: QuantityType[] = [];
  countries: Country[] = [];
  maturityCodes: MaturityCode[] = [];
  validationStatuses: ValidationStatus[] = [];
  marketTypes: MarketType[] = [];
  societesGestions: SocieteGestion[] = [];
  indexations: Indexation[] = [];
  securitySectors: SecuritySector[] = [];
  secteurGestions: SecteurGestion[] = [];
  riskSectors: RiskSecteur[] = [];
  quotationNatures: QuotationNature[] = [];
  assetSubClasses: BondSubClass[] = [];
  opcvmFundTypes: OpcvmFundType[] = [];
  cities: City[] = [];
  quotationTypes: QuotationType[] = [];

  opcvmCompositionTypeMap = OpcvmCompositionTypeMap;
  opcvmCompositionType = OpcvmCompositionType;

  _addForm: FormGroup;
  _generalGroup: FormGroup;
  _emissionGroup: FormGroup;
  _cotationGroup: FormGroup;
  _otherGroup: FormGroup;
  _linksGroup: FormArray;
  errors: any;
  linkErrors: any;
  linkWeightErrors = false;
  loading = false;

  selectedIsins = {
    Bonds: [],
    Equities: [],
  };

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _opcvmService: OpcvmService,
    private _opcvmCompositionService: OpcvmCompositionService,
    private _issuerService: IssuerService,
    private _centralagentService: CentralizingAgentService,
    private _basicTypeGetterService: BasicTypeGetterService,
    private _bondSubClassService : BondSubClassService,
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
      Ticker: ["", [ServerValidation]],
      Name: ["", [Validators.required, ServerValidation]],
      AssetClassID: ["", [Validators.required, ServerValidation]],
      OpcvmFundTypeID: ["", [Validators.required, ServerValidation]],
      IssuerID: ["", [Validators.required, ServerValidation]],
      CurrencyID: ["", [Validators.required, ServerValidation]],
      CentralizingAgentID: ["", [ServerValidation]],
      FormID: ["", [ServerValidation]],
      IsDematerialized: [false, [ServerValidation]],
    });
    this._emissionGroup = this._fb.group({
      IssueDate: ["", [Validators.required, ServerValidation]],
      IssueAmount: [, [Validators.required, ServerValidation]],
      IssuePrice: [, [ServerValidation]],
      IssueYield: [, [ServerValidation]],
      CurrentFaceValue: [null, [Validators.required, ServerValidation]],
      CurrentFaceValueDate: [null, [Validators.required, ServerValidation]],
      InitialNumberOfShares: [null, [Validators.required, ServerValidation]],
    });
    this._cotationGroup = this._fb.group({
      IsQuotation: [false, [Validators.required, ServerValidation]],
      QuotationModeID: ["", [ServerValidation]],
      QuotationNatureID: ["", [Validators.required, ServerValidation]],
      QuotationTypeID: ["", [ServerValidation]],
      MarketID: ["", [Validators.required, ServerValidation]],
      IsDelisted: [false, [Validators.required, ServerValidation]],
      DelistingDate: ["", [ServerValidation]],
    });
    this._otherGroup = this._fb.group({
      Cusip: [, [ServerValidation]],
      Tick: [, [ServerValidation]],
      LongName: [, [ServerValidation]],
      AssetSubClassID: [, [Validators.required, ServerValidation]],
      SecuritySectorID: [, [Validators.required, ServerValidation]],
      IsSubordonne: [false, [Validators.required, ServerValidation]],
      TradingSize: [, [ServerValidation]],
      QuantityTypeID: [, [Validators.required, ServerValidation]],
      MaturityDate: [, [Validators.required, ServerValidation]],
      MaturityCodeID: [, [ServerValidation]],
      CountryID: [, [Validators.required, ServerValidation]],
      CityID: [, [ServerValidation]],
      IndexationRateID: [, [ServerValidation]],
      DividendFrequencyID: [, [Validators.required, ServerValidation]],
      IsPayDividend: [false, [Validators.required, ServerValidation]],
      IsIndex: [false, [Validators.required, ServerValidation]],
      IsFundsDecimal: [false, [Validators.required, ServerValidation]],
      IsDedicated: [false, [Validators.required, ServerValidation]],
      IsTaxExemption: [false, [Validators.required, ServerValidation]],
      SocieteGestionID: [, [ServerValidation]],
      IsManaged: [false, [Validators.required, ServerValidation]],
      MarketTypeID: [, [ServerValidation]],
      NominalDecimal: [, [ServerValidation]],
      ActifNetGlobal: [, [Validators.required, ServerValidation]],
      ValidationStatusID: [, [Validators.required, ServerValidation]],
    });

    this._addForm = this._fb.group({
      general: this._generalGroup,
      emission: this._emissionGroup,
      cotation: this._cotationGroup,
      other: this._otherGroup,
      links: this._fb.array([]),
    });
  }

  fillLists() {
    //maybe a default values call in the future
    this.loadValues();
  }

  patchForm(): void {
    this._opcvmService
      .GetById(this.data.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((opcvm) => {
        this.editedOpcvm = opcvm;

        this._generalGroup.patchValue({
          Isin: opcvm.Isin,
          Ticker: opcvm.Ticker,
          Name: opcvm.Name,
          AssetClassID: opcvm.AssetClassID,
          OpcvmFundTypeID: opcvm.OpcvmFundTypeID,
          IssuerID: opcvm.IssuerID,
          CurrencyID: opcvm.CurrencyID,
          CentralizingAgentID: opcvm.CentralizingAgentID,
          FormID: opcvm.FormID,
          IsDematerialized: opcvm.IsDematerialized,
        });

        this._emissionGroup.patchValue({
          IssueDate: opcvm.IssueDate,
          IssueAmount: opcvm.IssueAmount,
          IssuePrice: opcvm.IssuePrice,
          IssueYield: opcvm.IssueYield,
          CurrentFaceValue: opcvm.CurrentFaceValue,
          CurrentFaceValueDate: opcvm.CurrentFaceValueDate,
          InitialNumberOfShares: opcvm.InitialNumberOfShares,
        });

        this._cotationGroup.patchValue({
          IsQuotation: opcvm.IsQuotation,
          QuotationModeID: opcvm.QuotationModeID,
          QuotationNatureID: opcvm.QuotationNatureID,
          QuotationTypeID: opcvm.QuotationTypeID,
          MarketID: opcvm.MarketID,
          IsDelisted: opcvm.IsDelisted,
          DelistingDate: opcvm.DelistingDate,
        });

        this._otherGroup.patchValue({
          Cusip: opcvm.Cusip,
          Tick: opcvm.Tick,
          LongName: opcvm.LongName,
          AssetSubClassID: opcvm.AssetSubClassID,
          SecuritySectorID: opcvm.SecuritySectorID,
          IsSubordonne: opcvm.IsSubordonne,
          TradingSize: opcvm.TradingSize,
          QuantityTypeID: opcvm.QuantityTypeID,
          MaturityDate: opcvm.MaturityDate,
          MaturityCodeID: opcvm.MaturityCodeID,
          CountryID: opcvm.CountryID,
          CityID: opcvm.CityID,
          IndexationRateID: opcvm.IndexationRateID,
          DividendFrequencyID: opcvm.DividendFrequencyID,
          IsPayDividend: opcvm.IsPayDividend,
          IsIndex: opcvm.IsIndex,
          IsFundsDecimal: opcvm.IsFundsDecimal,
          IsDedicated: opcvm.IsDedicated,
          IsTaxExemption: opcvm.IsTaxExemption,
          SocieteGestionID: opcvm.SocieteGestionID,
          IsManaged: opcvm.IsManaged,
          MarketTypeID: opcvm.MarketTypeID,
          NominalDecimal: opcvm.NominalDecimal,
          ActifNetGlobal: opcvm.ActifNetGlobal,
          ValidationStatusID: opcvm.ValidationStatusID,
        });

        // get opcvm compositions
        this._opcvmCompositionService
          .GetByOpcvmId(this.editedOpcvm.ID)
          .subscribe((links) => {
            console.log(links);
            links.map((x) => {
              this.addLink(x);
            });
          });
      });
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
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Currencies)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.currencies = res;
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
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Forms)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.forms = res;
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
        this.assetSubClasses = (res as BondSubClass[]).filter(x => x.Category == 'OPCVM');
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Indexations)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.indexations = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.City)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.cities = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.OpcvmFundType)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.opcvmFundTypes = res;
      });
    this.patchForm();
  }

  get Links(): FormArray {
    return this._addForm.controls.links as FormArray;
  }

  addLink(link?: OpcvmComposition): void {
    const linkGroup = this._fb.group({
      general: this._fb.group({
        ID: [link?.ID ?? null, [ServerValidation]],
        Type: [
          OpcvmCompositionTypeReverseMap.get(link?.Type + "") ?? null,
          [ServerValidation],
        ],
        Weight: [
          link?.Weight ?? 0,
          [ServerValidation, Validators.min(0), Validators.max(100)],
        ],
        BondID: [link?.BondID ?? null, [ServerValidation]],
        EquityID: [link?.EquityID ?? null, [ServerValidation]],
        FaceValue: [link?.FaceValue ?? null, [ServerValidation]],
      }),
    });

    this.Links.push(linkGroup);

    linkGroup.get("general.Weight").valueChanges.subscribe((v) => {
      const faceValue = this._emissionGroup.value.CurrentFaceValue;
      linkGroup.get("general.FaceValue").patchValue(faceValue * (v * 0.01));

      const weightTotal = this.Links.value.reduce(
        (acc, current) => acc + current.general.Weight,
        0
      );
      this.linkWeightErrors = weightTotal > 100;
    });
  }

  selectIsin(isin: any, linkIndex: number): void {
    if (
      this.Links.at(linkIndex).value.general.Type == OpcvmCompositionType.Bond
    ) {
      this.Links.at(linkIndex).patchValue({
        general: {
          BondID: isin.ID,
        },
      });

      this.selectedIsins.Bonds.push(isin.Isin);
    } else {
      this.Links.at(linkIndex).patchValue({
        general: {
          EquityID: isin.ID,
        },
      });
      this.selectedIsins.Equities.push(isin.Isin);
    }
  }

  deleteLink(linkIndex: number): void {
    const link = this.Links.get(`${linkIndex}.general`)
    if( link.value.ID  ){
      this._opcvmCompositionService.Delete(link.value.ID).subscribe(res => {
        this.Links.removeAt(linkIndex);
      }, err => {
        this.linkErrors = err.message
      })
    }else{
      this.Links.removeAt(linkIndex);
    }
  }

  getIsinSelectorLabel(linkIndex: number): string {
    return this.Links.at(linkIndex).value.Type == OpcvmCompositionType.Bond
      ? "Bond"
      : "Equity";
  }

  submit() {
    this._opcvmService
      .Edit(this.data.ID, this.getValueFromForm())
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          const obs: Observable<any>[] = [];
          this.getCompositionLinks(this.editedOpcvm.ID).map((link) => {
            if (link.ID) {
              obs.push(this._opcvmCompositionService.Edit(link.ID, link));
            } else {
              obs.push(this._opcvmCompositionService.Add(link));
            }
          });
          if (obs.length == 0) {
            this.loading = false;
          }
          forkJoin(obs)
            .pipe(takeUntil(this._destroyed$))
            .subscribe(
              (res) => {
                this.errors = null;
                this.loading = false;
                this.dialogRef.close({
                  status: DialogResponseStatus.Success,
                } as DialogResponse);
              },
              (err) => {
                this.errors = err.message;
                this.loading = false;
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
    return new OpcvmDto({
      Isin: this._addForm.value.general.Isin,
      Ticker: this._addForm.value.general.Ticker,
      Name: this._addForm.value.general.Name,
      AssetClassID: this._addForm.value.general.AssetClassID,
      OpcvmFundTypeID: this._addForm.value.general.OpcvmFundTypeID,
      IssuerID: this._addForm.value.general.IssuerID,
      CurrencyID: this._addForm.value.general.CurrencyID,
      CentralizingAgentID: this._addForm.value.general.CentralizingAgentID,
      FormID: this._addForm.value.general.FormID,
      IsDematerialized: this._addForm.value.general.IsDematerialized,
      IssueDate: SHORTDATE(this._addForm.value.emission.IssueDate),
      IssueAmount: this._addForm.value.emission.IssueAmount,
      IssuePrice: this._addForm.value.emission.IssuePrice,
      IssueYield: this._addForm.value.emission.IssueYield,
      CurrentFaceValue: this._addForm.value.emission.CurrentFaceValue,
      CurrentFaceValueDate: SHORTDATE(
        this._addForm.value.emission.CurrentFaceValueDate
      ),
      InitialNumberOfShares: this._addForm.value.emission.InitialNumberOfShares,
      IsQuotation: this._addForm.value.cotation.IsQuotation,
      QuotationModeID: this._addForm.value.cotation.QuotationModeID,
      QuotationNatureID: this._addForm.value.cotation.QuotationNatureID,
      QuotationTypeID: this._addForm.value.cotation.QuotationTypeID,
      MarketID: this._addForm.value.cotation.MarketID,
      IsDelisted: this._addForm.value.cotation.IsDelisted,
      DelistingDate: SHORTDATE(this._addForm.value.cotation.DelistingDate),
      Cusip: this._addForm.value.other.Cusip,
      Tick: this._addForm.value.other.Tick,
      LongName: this._addForm.value.other.LongName,
      AssetSubClassID: this._addForm.value.other.AssetSubClassID,
      SecuritySectorID: this._addForm.value.other.SecuritySectorID,
      IsSubordonne: this._addForm.value.other.IsSubordonne,
      TradingSize: this._addForm.value.other.TradingSize,
      QuantityTypeID: this._addForm.value.other.QuantityTypeID,
      MaturityDate: SHORTDATE(this._addForm.value.other.MaturityDate),
      MaturityCodeID: this._addForm.value.other.MaturityCodeID,

      CountryID: this._addForm.value.other.CountryID,
      CityID: this._addForm.value.other.CityID,
      IndexationRateID: this._addForm.value.other.IndexationRateID,
      DividendFrequencyID: this._addForm.value.other.DividendFrequencyID,
      IsPayDividend: this._addForm.value.other.IsPayDividend,
      IsIndex: this._addForm.value.other.IsIndex,
      IsFundsDecimal: this._addForm.value.other.IsFundsDecimal,
      IsDedicated: this._addForm.value.other.IsDedicated,
      IsTaxExemption: this._addForm.value.other.IsTaxExemption,
      SocieteGestionID: this._addForm.value.other.SocieteGestionID,
      IsManaged: this._addForm.value.other.IsManaged,
      MarketTypeID: this._addForm.value.other.MarketTypeID,
      NominalDecimal: this._addForm.value.other.NominalDecimal,
      ActifNetGlobal: this._addForm.value.other.ActifNetGlobal,
      ValidationStatusID: this._addForm.value.other.ValidationStatusID,
    });
  }

  getCompositionLinks(opcvmId: number): OpcvmCompositionDto[] {
    return this.Links.value.map((link) => {
      return new OpcvmCompositionDto({
        ID: link.general.ID,
        OpcvmID: opcvmId,
        BondID: link.general.BondID,
        EquityID: link.general.EquityID,
        Type: link.general.Type,
        Weight: link.general.Weight,
        FaceValue: link.general.FaceValue,
      });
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
          "Name",
          "AssetClassID",
          "OpcvmFundTypeID",
          "IssuerID",
          "CurrencyID",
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
          "IssueDate",
          "IssueAmount",
          "IssuePrice",
          "IssueYield",
          "CurrentFaceValue",
          "CurrentFaceValueDate",
          "InitialNumberOfShares",
        ].includes(key)
      ) {
        this._emissionGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      } else if (
        [
          "IsQuotation",
          "QuotationModeID",
          "QuotationNatureID",
          "QuotationTypeID",
          "MarketID",
          "IsDelisted",
          "DelistingDate",
        ].includes(key)
      ) {
        this._cotationGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      } else if (
        [
          "Cusip",
          "Tick",
          "LongName",
          "AssetSubClassID",
          "SecuritySectorID",
          "IsSubordonne",
          "TradingSize",
          "QuantityTypeID",
          "MaturityDate",
          "MaturityCodeID",
          "IssueAmount",
          "IssuePrice",
          "IssueYield",
          "CountryID",
          "CityID",
          "IndexationRateID",
          "DividendFrequencyID",
          "IsPayDividend",
          "IsIndex",
          "IsFundsDecimal",
          "IsDedicated",
          "IsTaxExemption",
          "SocieteGestionID",
          "IsManaged",
          "MarketTypeID",
          "NominalDecimal",
          "ActifNetGlobal",
          "ValidationStatusID",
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
