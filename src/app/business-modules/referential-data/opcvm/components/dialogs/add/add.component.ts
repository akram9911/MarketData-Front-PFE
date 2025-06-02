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
  OpcvmFundType,
  QuotationType,
  DividendPolicy,
  JourVL
} from "../../../../common/models/common-models.model";
import {
  UntypedFormGroup,
  UntypedFormBuilder,
  Validators,
  UntypedFormArray,
  FormControl,
} from "@angular/forms";
import { MatDialogRef as MatDialogRef, MAT_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/dialog";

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
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
import { OpcvmCompositionDto, OpcvmDto } from "../../../models/opcvm-dto.model";
import { OpcvmService } from "../../../services/opcvm.service";
import {
  Opcvm,
  OpcvmCompositionType,
  OpcvmCompositionTypeMap,
  OpcvmDtoDefaultValues,
} from "../../../models/opcvm.model";
import { OpcvmCompositionService } from "../../../services/opcvm-composition.service";
import { BondSubClassService, IndexationsService } from "../../../../basic/services/basic.service";
import { OpcvmTermsheetService } from "../../../services/opcvm-termsheet.service";
import { OpcvmTermSheet } from "../../../models/opcvm-term-sheet.model";
import { forkJoin, Observable, of } from "rxjs";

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
  _opcvm: OpcvmDto;
  _assetClassID: number
  currencies: Currency[] = [];
  equityClasses: EquityClass[] = [];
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
  quotationTypes: QuotationType[] = [];
  dividendPolicies: DividendPolicy[] = [];
  JoursVL: JourVL[] = [];

  depositairesCentral: BasicModel[] = [];

  depositaires: BasicModel[] = [];
  categorieFiscales: BasicModel[] = [];
  modeReglements: BasicModel[] = [];
  statutLegals: BasicModel[] = [];

  opcvmCompositionTypeMap = OpcvmCompositionTypeMap;
  opcvmCompositionType = OpcvmCompositionType;

  _addForm: UntypedFormGroup;
  _generalGroup: UntypedFormGroup;
  _emissionGroup: UntypedFormGroup;
  _cotationGroup: UntypedFormGroup;
  _otherGroup: UntypedFormGroup;
  _linksGroup: UntypedFormArray;
  errors: any;

  // submit Equity
  createdFlag = false;
  createdOpcvm: Opcvm;

  selectedIsins = {
    Bonds: [],
    Equities: [],
  };

  mapLibKeyErr = new Map<string, string>([
    ["IssueDate", "Issue Date"],
    ["IssueAmount", "Issue amount"],
    ["IssuePrice", "Issue price"],
    ["InitialNumberOfShares", "Initial number of shares"],
    ["AssetClassID", "Asset Class"],
    ["OpcvmFundTypeID", "Opcvm Fund Type"],
    ["IssuerID", "Issuer"],
    ["CurrencyID", "Currency"],
    ["CentralizingAgentID", "Centralizing Agent"],
    ["FormID", "Form"],
    ["IsDematerialized", "Is Dematerialized"],
    ["AssetSubClassID", "Asset Sub Class"],
    ["IsQuotation", "Is Quotation"],
    ["QuotationModeID", "Quotation Mode"],
    ["QuotationNatureID", "Quotation Nature"],
    ["QuotationTypeID", "Quotation Type"],
    ["MarketID", "Stock exchange"],
    ["IsDelisted", "Is Delisted"],
    ["DelistingDate", "Delisting Date"],
    ["LongName", "Long Name"],
    ["SecuritySectorID", "Security Sector"],
    ["IsSubordonne", "Is Subordonne"],
    ["TradingSize", "Trading Size"],
    ["QuantityTypeID", "Quantity Type"],
    ["IssueAmount", "Issue Amount"],
    ["IssuePrice", "Issue Price"],
    ["CountryID", "Country"],
    ["DividendFrequencyID", "Dividend Frequency"],
    ["IsPayDividend", "Is Pay Dividend"],
    ["IsIndex", "Is Index"],
    ["IsFundsDecimal", "Is Funds Decimal"],
    ["IsDedicated", "Is Dedicated"],
    ["IsTaxExemption", "Is Tax Exemption"],
    ["SocieteGestionID", "Societe Gestion"],
    ["IsManaged", "Is Managed"],
    ["MarketTypeID", "Market Type"],
    ["NominalDecimal", "Nominal Decimal"],
    ["ActifNetGlobal", "Actif Net Global"],
    ["ValidationStatusID", "Validation Status"],
    ["FrequencyVLID", "Frequency VL"],
    ["JourVLID", "Jour VL"],
    ["MinFundLimit", "Min Fund Limit"],
    ["MaxFundLimit", "Max Fund Limit"],
    ["DividendPolicyID", "Dividend Policy"],
    ["DepositaireCentralID", "Depositaire Central"]
  ]);

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _opcvmService: OpcvmService,
    private _opcvmCompositionService: OpcvmCompositionService,
    private _issuerService: IssuerService,
    private _centralagentService: CentralizingAgentService,
    private _basicTypeGetterService: BasicTypeGetterService,
    private _defaultvalueService: DefaultValuesService,
    private _bondSubClassService: BondSubClassService,
    private _indexationsService: IndexationsService,
    private _termsheetService: OpcvmTermsheetService,
    private _fb: UntypedFormBuilder,
    private _cdr: ChangeDetectorRef
  ) {
    super();
  }

  ngOnInit() {
    this.fillLists();
    this.initForms();
    this.initData();
    //this.dummyOPCVM()//default values for testing
  }
   private initData(){
    this._basicTypeGetterService
      .getAll(BasicTypes.AssetClasses)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this._assetClassID=res.find(
            (x) => x.ShortName == OpcvmDtoDefaultValues.get("AssetClassID")
          )?.ID;
      });
   }
  dummyOPCVM() {
    this._generalGroup.patchValue({
      Isin: "MA0002010801",
      Name: "DUMMY",
    });
    this._emissionGroup.patchValue({
      IssueDate: new Date(),
      IssuePrice: 100,
      InitialNumberOfShares: 100,
    });
    this._otherGroup.patchValue({
      ActifNetGlobal: 100,
    });
  }

  initForms() {
    this._generalGroup = this._fb.group({
      Isin: ["", [Validators.required, ServerValidation]],
      Ticker: ["", [ServerValidation]],
      Name: ["", [Validators.required, ServerValidation]],
     // AssetClassID: [, [Validators.required, ServerValidation]],
      OpcvmFundTypeID: ["", [Validators.required, ServerValidation]],
      IssuerID: ["", [Validators.required, ServerValidation]],
      CurrencyID: ["", [Validators.required, ServerValidation]],
      CentralizingAgentID: ["", [ServerValidation]],
      FormID: ["", [ServerValidation]],
      IsDematerialized: [false, [ServerValidation]],
      AssetSubClassID: [null, [Validators.required, ServerValidation]],
    });
    this._emissionGroup = this._fb.group({
      IssueDate: ["", [Validators.required, ServerValidation]],
      IssueAmount: [, [Validators.required, ServerValidation]],
      IssuePrice: [, [Validators.required, ServerValidation]],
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
      SecuritySectorID: [, [Validators.required, ServerValidation]],
      IsSubordonne: [false, [ServerValidation]],
      TradingSize: [, [ServerValidation]],
      QuantityTypeID: [, [Validators.required, ServerValidation]],

      CountryID: [, [Validators.required, ServerValidation]],
      DividendFrequencyID: [, [Validators.required, ServerValidation]],
      IsPayDividend: [false, [ServerValidation]],
      IsIndex: [false, [ServerValidation]],
      IsFundsDecimal: [false, [ServerValidation]],
      IsDedicated: [false, [ServerValidation]],
      IsTaxExemption: [false, [ServerValidation]],
      SocieteGestionID: [, [ServerValidation]],
      IsManaged: [false, [ServerValidation]],
      MarketTypeID: [, [ServerValidation]],
      NominalDecimal: [, [ServerValidation]],
      ActifNetGlobal: [, [Validators.required, ServerValidation]],
      ValidationStatusID: [{ value: null, disabled: true }, [ ServerValidation]],
      FrequencyVLID: [, [ServerValidation]],
      JourVLID: [, [ServerValidation]],
      DividendPolicyID: [, [ServerValidation]],
      MinFundLimit: [, [ServerValidation]],
      MaxFundLimit: [, [ServerValidation]],
      DepositaireCentralID: [, [ServerValidation, Validators.required]],
      DepositaireID:[, [ServerValidation, Validators.required]],
      CategorieFiscaleID: [, [ServerValidation]],
      ModeReglementID: [, [ServerValidation]],
      StatutLegalID: [, [ServerValidation]],
      CodeAMMC:[, [ServerValidation]],
      MinCapital: [, [ServerValidation]],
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
    this._defaultvalueService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          res
            .filter((x) => x.Tables == TablesMap.get(Tables.OPCVM))
            .map((x) => {
              OpcvmDtoDefaultValues.set(x.Navfields + "ID", x.DefaultValue);
            });
          this.loadValues();
        },
        (err) => {
          this.loadValues();
        }
      );
  }

  loadValues(): void {
   /* this._basicTypeGetterService
      .getAll(BasicTypes.AssetClasses)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.assetClasses = res;
        this._generalGroup.patchValue({
          AssetClassID: this.assetClasses.find(
            (x) => x.ShortName == OpcvmDtoDefaultValues.get("AssetClassID")
          )?.ID,
        });
      });*/
    this._basicTypeGetterService
      .getAll(BasicTypes.Currencies)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.currencies = res;
        this._generalGroup.patchValue({
          CurrencyID: this.currencies.find(
            (x) => x.ShortName == OpcvmDtoDefaultValues.get("CurrencyID")
          )?.ID,
        });
      });
    this._issuerService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.issuers = res;
        this._generalGroup.patchValue({
          IssuerID: this.issuers.find(
            (x) => x.ShortName == OpcvmDtoDefaultValues.get("IssuerID")
          )?.ID,
        });
      });
    this._centralagentService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.centralizingAgents = res;
        this._generalGroup.patchValue({
          CentralizingAgentID: this.centralizingAgents.find(
            (x) =>
              x.ShortName == OpcvmDtoDefaultValues.get("CentralizingAgentID")
          )?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.StockExchange)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.stockExchanges = res;
        this._generalGroup.patchValue({
          MarketID: this.stockExchanges.find(
            (x) => x.ShortName == OpcvmDtoDefaultValues.get("ExchangeID")
          )?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Forms)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.forms = res;
        this._generalGroup.patchValue({
          FormID: this.forms.find(
            (x) => x.ShortName == OpcvmDtoDefaultValues.get("FormID")
          )?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Frequency)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.dividendFrequencies = res;
        this._otherGroup.patchValue({
          DividendFrequencyID: this.dividendFrequencies.find(
            (x) =>
              x.ShortName == OpcvmDtoDefaultValues.get("DividendFrequencyID")
          )?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.QuotationModes)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.quotationModes = res;
        this._cotationGroup.patchValue({
          QuotationModeID: this.quotationModes.find(
            (x) => x.ShortName == OpcvmDtoDefaultValues.get("QuotationModeID")
          )?.ID,
        });
      });

    this._basicTypeGetterService
      .getAll(BasicTypes.QuantityType)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.quantityTypes = res;
        this._otherGroup.patchValue({
          QuotationTypeID: this.quantityTypes.find(
            (x) => x.ShortName == OpcvmDtoDefaultValues.get("QuotationTypeID")
          )?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Countries)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.countries = res;
        this._otherGroup.patchValue({
          CountryID: this.countries.find(
            (x) => x.ShortName == OpcvmDtoDefaultValues.get("CountryID")
          )?.ID,
        });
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
            (x) =>
              x.ShortName == OpcvmDtoDefaultValues.get("ValidationStatusID")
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
        this._otherGroup.patchValue({
          SecuritySectorID: this.securitySectors.find(
            (x) => x.ShortName == OpcvmDtoDefaultValues.get("SecuritySectorID")
          )?.ID,
        });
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
        this._otherGroup.patchValue({
          QuotationNatureID: this.quotationNatures.find(
            (x) => x.ShortName == OpcvmDtoDefaultValues.get("QuotationNatureID")
          )?.ID,
        });
      });
    this._bondSubClassService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.assetSubClasses = (res as BondSubClass[]).filter(
          (x) => x.Category == "OPCVM"
        );
        this._otherGroup.patchValue({
          AssetSubClassID: this.assetSubClasses.find(
            (x) => x.Description == OpcvmDtoDefaultValues.get("AssetSubClassID")
          )?.ID,
        });
      });
    this._indexationsService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.indexations = res as Indexation[];
      });

    this._basicTypeGetterService
      .getAll(BasicTypes.OpcvmFundType)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.opcvmFundTypes = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.QuotationType)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.quotationTypes = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.DividendPolicy)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.dividendPolicies = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.JourVL)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.JoursVL = res;
      });

    this._basicTypeGetterService
      .getAll(BasicTypes.DepositaireCentral)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.depositairesCentral = res));

      this._basicTypeGetterService
      .getAll(BasicTypes.Depositaire)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.depositaires = res));
      this._basicTypeGetterService
      .getAll(BasicTypes.CategorieFiscale)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.categorieFiscales = res));
      this._basicTypeGetterService
      .getAll(BasicTypes.ModeReglement)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.modeReglements = res));
      this._basicTypeGetterService
      .getAll(BasicTypes.StatutLegal)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.statutLegals = res));

  }

  get Links(): UntypedFormArray {
    return this._addForm.controls.links as UntypedFormArray;
  }

  addLink(): void {
    const faceValue = this._emissionGroup.value.IssuePrice;
    const link = this._fb.group({
      general: this._fb.group({
        Type: [, [ServerValidation, Validators.required]],
        Weight: [
          0,
          [
            ServerValidation,
            Validators.min(0),
            Validators.max(100),
            Validators.required,
          ],
        ],
        BondID: [, [ServerValidation]],
        EquityID: [, [ServerValidation]],
        FaceValue: [, [ServerValidation, Validators.required]],
      }),
    });
    link.get("general.Weight").valueChanges.subscribe((v) => {
      link.get("general.FaceValue").patchValue(faceValue * (v * 0.01));
    });
    this.Links.push(link);

    this._cdr.detectChanges();
  }

  formState() {
    console.log(this._addForm);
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
    this.Links.removeAt(linkIndex);
  }

  getIsinSelectorLabel(linkIndex: number): string {
    return this.Links.at(linkIndex).value.Type == OpcvmCompositionType.Bond
      ? "Bond"
      : "Equity";
  }

  onFrequencyVLChange() {
    this._otherGroup.patchValue({
      JourVLID: null,
    });
  }

  mapProspectusesWithOpcvmId(id: number): OpcvmTermSheet[] {
    return this.prospectuses.map(prospectus => ({
      ...prospectus,
      OpcvmID: id
    }));
  }

  prospectuses: OpcvmTermSheet[] = [];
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

          const termSheet = new OpcvmTermSheet(fileByteArray);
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

  linksError = false;
  loading = false;

  submit() {
    this.linksError = false;
    this.loading = true;
    this._opcvmService
      .Add(this.getValueFromForm())
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (opcvm) => {
          this.createdOpcvm = opcvm;

          const compositionLinks: OpcvmCompositionDto[] = this.getCompositionLinks(opcvm.ID);
          const optionsObs: Observable<any>[] = [];
          if (compositionLinks.length > 0) {
            optionsObs.push(this._opcvmCompositionService.AddItems(compositionLinks));
          }
          if (this.prospectuses.length > 0) {
            optionsObs.push(
              this._termsheetService.AddItems(
                this.mapProspectusesWithOpcvmId(this.createdOpcvm.ID)
              )
            );
          }

          optionsObs.push(of(1));
          forkJoin(optionsObs)
            .pipe(takeUntil(this._destroyed$))
            .subscribe(
              (res) => {
                this.createdFlag = true;
                this.loading = true;
                this.dialogRef.close({
                  status: DialogResponseStatus.Success,
                } as DialogResponse);
              },
              (err) => {
                this.linksError = true;
                this.errors = err.message;
                this.loading = false;
                this._opcvmService.Delete(opcvm.ID).subscribe((deleteRes) => {
                  console.log("OPCVM Deleted");
                });
              }
            );
        },
        (err) => {
          this.loading = false;
          this.errors = err.message;
          this.matchErrorsWithFormControls();
        }
      );
  }

  getValueFromForm() {
    //  return new OpcvmDto(flattenObject(this._addForm.value))
    const addFormRawValue = this._addForm.getRawValue();
    if (this.prospectuses && this.prospectuses.length) {
      const isin = addFormRawValue.general.Isin;
  
      this.prospectuses.forEach((prospectus) => {
        prospectus.Isin = isin;
      });
    }
    const othersRawValue=this._otherGroup.getRawValue();
    return new OpcvmDto({
      Isin: this._addForm.value.general.Isin,
      Ticker: this._addForm.value.general.Ticker,
      Name: this._addForm.value.general.Name,
      AssetClassID:this._assetClassID, //this._addForm.value.general.AssetClassID,
      OpcvmFundTypeID: this._addForm.value.general.OpcvmFundTypeID,
      IssuerID: this._addForm.value.general.IssuerID,
      CurrencyID: this._addForm.value.general.CurrencyID,
      CentralizingAgentID: this._addForm.value.general.CentralizingAgentID,
      FormID: this._addForm.value.general.FormID,
      IsDematerialized: this._addForm.value.general.IsDematerialized,
      AssetSubClassID: this._addForm.value.general.AssetSubClassID,
      IssueDate: SHORTDATE(this._addForm.value.emission.IssueDate),
      IssueAmount: this._addForm.value.emission.IssueAmount,
      IssuePrice: this._addForm.value.emission.IssuePrice,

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
      SecuritySectorID: this._addForm.value.other.SecuritySectorID,
      IsSubordonne: this._addForm.value.other.IsSubordonne,
      TradingSize: this._addForm.value.other.TradingSize,
      QuantityTypeID: this._addForm.value.other.QuantityTypeID,

      CountryID: this._addForm.value.other.CountryID,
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
      ValidationStatusID: othersRawValue.ValidationStatusID,
      FrequencyVLID: this._addForm.value.other.FrequencyVLID,
      JourVLID: this._addForm.value.other.JourVLID,
      MinFundLimit: this._addForm.value.other.MinFundLimit,
      MaxFundLimit: this._addForm.value.other.MaxFundLimit,
      DividendPolicyID: this._addForm.value.other.DividendPolicyID,
      DepositaireCentralID: this._addForm.value.other.DepositaireCentralID,
      DepositaireID: this._addForm.value.other.DepositaireID,
      CategorieFiscaleID: this._addForm.value.other.CategorieFiscaleID,
      ModeReglementID: this._addForm.value.other.ModeReglementID,
      CodeAMMC: this._addForm.value.other.CodeAMMC,
      MinCapital: this._addForm.value.other.MinCapital,
      StatutLegalID: this._addForm.value.other.StatutLegalID,
      OpcvmTermSheets: this.prospectuses,
    });
  }

  getCompositionLinks(opcvmId: number): OpcvmCompositionDto[] {
    return this.Links.value.map((link) => {
      return new OpcvmCompositionDto({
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

  setErrorsToLinks() {
    this.Links.controls.map((link: UntypedFormGroup) => {
      const generalGroup = link.controls["general"] as UntypedFormGroup;
      generalGroup.controls["Type"].setErrors({ ServerValidation: true });
    });
  }
  getLibkeyErreur(key: string): string {
    if (this.mapLibKeyErr.has(key)) {
      return this.mapLibKeyErr.get(key);
    }
    return null;
  }
  matchErrorsWithFormControls() {
    Object.keys(this.errors).map((key) => {
      for (let i in this.errors[key]) {
        var err = this.errors[key][i];
        let libKeyErr: string = this.getLibkeyErreur(key);
        if (libKeyErr) {
          this.errors[key][i] = err.replace(key, libKeyErr);
        }
      }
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
          "AssetSubClassID",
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
          "SecuritySectorID",
          "IsSubordonne",
          "TradingSize",
          "QuantityTypeID",
          "IssueAmount",
          "IssuePrice",
          "CountryID",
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
          "FrequencyVLID",
          "JourVLID",
          "MinFundLimit",
          "MaxFundLimit",
          "DividendPolicyID",
          "DepositaireCentralID",
          "DepositaireID",
          "CategorieFiscaleID",
          "ModeReglementID",
          "CodeAMMC",
          "MinCapital",
          "StatutLegalID"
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
