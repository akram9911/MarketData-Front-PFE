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
  DividendPolicy,
  JourVL
} from "../../../../common/models/common-models.model";
import { UntypedFormGroup, UntypedFormBuilder, Validators, UntypedFormArray } from "@angular/forms";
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
  OpcvmComposition,
  OpcvmCompositionType,
  OpcvmCompositionTypeMap,
  OpcvmCompositionTypeReverseMap
} from "../../../models/opcvm.model";
import { forkJoin, Observable, of } from "rxjs";
import { OpcvmCompositionService } from "../../../services/opcvm-composition.service";
import { BondSubClassService, IndexationsService } from "../../../../basic/services/basic.service";
import { OpcvmTermSheet } from "../../../models/opcvm-term-sheet.model";
import { OpcvmTermsheetService } from "../../../services/opcvm-termsheet.service";
import * as saveAs from "file-saver";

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
  dividendPolicies : DividendPolicy[] = [];
  joursVL : JourVL[] = [];

  depositairesCentral: BasicModel[] = [];

  depositaires: BasicModel[] = [];
  categorieFiscales: BasicModel[] = [];
  modeReglements: BasicModel[] = [];
  statutLegals: BasicModel[] = [];

  termSheets: OpcvmTermSheet[] = [];

  opcvmCompositionTypeMap = OpcvmCompositionTypeMap;
  opcvmCompositionType = OpcvmCompositionType;

  _editForm: UntypedFormGroup;
  _generalGroup: UntypedFormGroup;
  _emissionGroup: UntypedFormGroup;
  _cotationGroup: UntypedFormGroup;
  _otherGroup: UntypedFormGroup;
  _linksGroup: UntypedFormArray;
  errors: any;
  linkErrors: any;
  linkWeightErrors = false;
  loading = false;
  ifEdited = false;
  validationResponse: any;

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
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _opcvmService: OpcvmService,
    private _opcvmCompositionService: OpcvmCompositionService,
    private _issuerService: IssuerService,
    private _centralagentService: CentralizingAgentService,
    private _basicTypeGetterService: BasicTypeGetterService,
    private _bondSubClassService: BondSubClassService,
    private _indexationsService: IndexationsService,
    private _termsheetService: OpcvmTermsheetService,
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
      Isin: ["", [Validators.required, ServerValidation]],
      Ticker: ["", [ServerValidation]],
      Name: ["", [Validators.required, ServerValidation]],
      //AssetClassID: ["", [Validators.required, ServerValidation]],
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
      IsSubordonne: [, [Validators.required, ServerValidation]],
      TradingSize: [, [ServerValidation]],
      QuantityTypeID: [, [Validators.required, ServerValidation]],
      CountryID: [, [Validators.required, ServerValidation]],
      DividendFrequencyID: [, [Validators.required, ServerValidation]],
      IsPayDividend: [, [Validators.required, ServerValidation]],
      IsIndex: [, [Validators.required, ServerValidation]],
      IsFundsDecimal: [, [Validators.required, ServerValidation]],
      IsDedicated: [, [Validators.required, ServerValidation]],
      IsTaxExemption: [, [Validators.required, ServerValidation]],
      SocieteGestionID: [, [ServerValidation]],
      IsManaged: [, [Validators.required, ServerValidation]],
      MarketTypeID: [, [ServerValidation]],
      NominalDecimal: [, [ServerValidation]],
      ActifNetGlobal: [, [Validators.required, ServerValidation]],
      ValidationStatusID: [{ value: null, disabled: true }, [ ServerValidation]],
      FrequencyVLID: [, [ServerValidation]],
      JourVLID: [, [ServerValidation]],
      MinFundLimit: [, [ServerValidation]],
      MaxFundLimit: [, [ServerValidation]],
      DividendPolicyID: [, [ServerValidation]],
      DepositaireCentralID: [, [ServerValidation, Validators.required]],
      DepositaireID:[, [ServerValidation, Validators.required]],
      CategorieFiscaleID: [, [ServerValidation]],
      ModeReglementID: [, [ServerValidation]],
      StatutLegalID: [, [ServerValidation]],
      CodeAMMC:[, [ServerValidation]],
      MinCapital: [, [ServerValidation]],
    });

    this._editForm = this._fb.group({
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
        this._assetClassID = opcvm.AssetClassID;
        this._generalGroup.patchValue({
          Isin: opcvm.Isin,
          Ticker: opcvm.Ticker,
          Name: opcvm.Name,
          // AssetClassID: opcvm.AssetClassID,
          OpcvmFundTypeID: opcvm.OpcvmFundTypeID,
          IssuerID: opcvm.IssuerID,
          CurrencyID: opcvm.CurrencyID,
          CentralizingAgentID: opcvm.CentralizingAgentID,
          FormID: opcvm.FormID,
          IsDematerialized: opcvm.IsDematerialized,
          AssetSubClassID: opcvm.AssetSubClassID,
        });

        this._emissionGroup.patchValue({
          IssueDate: opcvm.IssueDate,
          IssueAmount: opcvm.IssueAmount,
          IssuePrice: opcvm.IssuePrice,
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
          SecuritySectorID: opcvm.SecuritySectorID,
          IsSubordonne: opcvm.IsSubordonne,
          TradingSize: opcvm.TradingSize,
          QuantityTypeID: opcvm.QuantityTypeID,
          CountryID: opcvm.CountryID,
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
          FrequencyVLID: opcvm.FrequencyVLID,
          JourVLID: opcvm.JourVLID,
          MinFundLimit: opcvm.MinFundLimit,
          MaxFundLimit: opcvm.MaxFundLimit,
          DividendPolicyID: opcvm.DividendPolicyID,
          DepositaireCentralID: opcvm.DepositaireCentralID,
          DepositaireID: opcvm.DepositaireID,
          CategorieFiscaleID: opcvm.CategorieFiscaleID,
          ModeReglementID: opcvm.ModeReglementID,
          CodeAMMC: opcvm.CodeAMMC,
          MinCapital: opcvm.MinCapital,
          StatutLegalID: opcvm.StatutLegalID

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

        this._opcvmService
          .getTermsheets(opcvm.ID)
          .pipe(takeUntil(this._destroyed$))
          .subscribe(
            (res) => {
              this.termSheets = res;
            },
            (err) => {
              this.termSheets = [];
            }
          );
      });
  }

  loadValues(): void {
    this._basicTypeGetterService
      .getAll(BasicTypes.EquityClasses)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.equityClasses = res;
      });
   /* this._basicTypeGetterService
      .getAll(BasicTypes.AssetClasses)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.assetClasses = res;
      });*/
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
    this._bondSubClassService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.assetSubClasses = (res as BondSubClass[]).filter(
          (x) => x.Category == "OPCVM"
        );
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
      .getAll(BasicTypes.DividendPolicy)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.dividendPolicies = res;
      });
      this._basicTypeGetterService
      .getAll(BasicTypes.JourVL)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.joursVL = res;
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
    this.patchForm();
  }

  get Links(): UntypedFormArray {
    return this._editForm.controls.links as UntypedFormArray;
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
      const faceValue = this._emissionGroup.value.IssuePrice;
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
    const link = this.Links.get(`${linkIndex}.general`);
    if (link.value.ID) {
      this._opcvmCompositionService.Delete(link.value.ID).subscribe(
        (res) => {
          this.Links.removeAt(linkIndex);
        },
        (err) => {
          this.linkErrors = err.message;
        }
      );
    } else {
      this.Links.removeAt(linkIndex);
    }
  }

  getIsinSelectorLabel(linkIndex: number): string {
    return this.Links.at(linkIndex).value.Type == OpcvmCompositionType.Bond
      ? "Bond"
      : "Equity";
  }

  onFrequencyVLChange()
  {
    this._otherGroup.patchValue({
      JourVLID: null,
    });
  }

  mapTermSheetsWithOpcvmId(id: number): OpcvmTermSheet[] {
    return this.termSheets.map(ts => ({
      ...ts,
      OpcvmID: id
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

          const termSheet = new OpcvmTermSheet(fileByteArray);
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
    this.loading = true;
    this.errors=null;
    this._opcvmService
      .Edit(this.data.ID, this.getValueFromForm())
      .subscribe((res) => {
        const obs: Observable<any>[] = [];
        this.getCompositionLinks(this.editedOpcvm.ID).map((link) => {
          if (link.ID) {
            obs.push(this._opcvmCompositionService.Edit(link.ID, link));
          } else {
            obs.push(this._opcvmCompositionService.Add(link)); 
          }
        });
        obs.push(this._termsheetService.UpdateAllByOpcvm(this.data.ID, this.mapTermSheetsWithOpcvmId(this.data.ID)));

        if (obs.length == 0) {
          this.loading = false;
        }

        obs.push(of(1));
        forkJoin(obs)
          .pipe(takeUntil(this._destroyed$))
          .subscribe(
            (res) => {
              this._opcvmService
                .Edit(this.data.ID, this.getValueFromForm())
                .subscribe(
                  (res) => {
                    this.validationResponse = res;
                    this.dialogRef.close({
                      status: DialogResponseStatus.Success,
                    } as DialogResponse);
                  },
                  (err) => {
                    this.errors = err.message;
                    this.loading = false;
                    this.matchErrorsWithFormControls() ;
                  }
                );
            },
            (err) => {
              this.errors = err.message;
              this.loading = false;
              this.matchErrorsWithFormControls() ;
            }
          );
      },
      (err) => {
        this.errors = err.message;
        this.loading = false;
        this.matchErrorsWithFormControls() ;
      }
      );
      this.loading=false;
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
    return new OpcvmDto({
      Isin: this._editForm.value.general.Isin,
      Ticker: this._editForm.value.general.Ticker,
      Name: this._editForm.value.general.Name,
      AssetClassID:this._assetClassID,// this._editForm.value.general.AssetClassID,
      OpcvmFundTypeID: this._editForm.value.general.OpcvmFundTypeID,
      IssuerID: this._editForm.value.general.IssuerID,
      CurrencyID: this._editForm.value.general.CurrencyID,
      CentralizingAgentID: this._editForm.value.general.CentralizingAgentID,
      FormID: this._editForm.value.general.FormID,
      IsDematerialized: this._editForm.value.general.IsDematerialized,
      AssetSubClassID: this._editForm.value.general.AssetSubClassID,
      IssueDate: SHORTDATE(this._editForm.value.emission.IssueDate),
      IssueAmount: this._editForm.value.emission.IssueAmount,
      IssuePrice: this._editForm.value.emission.IssuePrice,

      InitialNumberOfShares: this._editForm.value.emission.InitialNumberOfShares,
      IsQuotation: this._editForm.value.cotation.IsQuotation,
      QuotationModeID: this._editForm.value.cotation.QuotationModeID,
      QuotationNatureID: this._editForm.value.cotation.QuotationNatureID,
      QuotationTypeID: this._editForm.value.cotation.QuotationTypeID,
      MarketID: this._editForm.value.cotation.MarketID,
      IsDelisted: this._editForm.value.cotation.IsDelisted,
      DelistingDate: SHORTDATE(this._editForm.value.cotation.DelistingDate),
      Cusip: this._editForm.value.other.Cusip,
      Tick: this._editForm.value.other.Tick,
      LongName: this._editForm.value.other.LongName,
      SecuritySectorID: this._editForm.value.other.SecuritySectorID,
      IsSubordonne: this._editForm.value.other.IsSubordonne,
      TradingSize: this._editForm.value.other.TradingSize,
      QuantityTypeID: this._editForm.value.other.QuantityTypeID,

      CountryID: this._editForm.value.other.CountryID,
      DividendFrequencyID: this._editForm.value.other.DividendFrequencyID,
      IsPayDividend: this._editForm.value.other.IsPayDividend,
      IsIndex: this._editForm.value.other.IsIndex,
      IsFundsDecimal: this._editForm.value.other.IsFundsDecimal,
      IsDedicated: this._editForm.value.other.IsDedicated,
      IsTaxExemption: this._editForm.value.other.IsTaxExemption,
      SocieteGestionID: this._editForm.value.other.SocieteGestionID,
      IsManaged: this._editForm.value.other.IsManaged,
      MarketTypeID: this._editForm.value.other.MarketTypeID,
      NominalDecimal: this._editForm.value.other.NominalDecimal,
      ActifNetGlobal: this._editForm.value.other.ActifNetGlobal,
      ValidationStatusID: othersRawValue.ValidationStatusID,

      FrequencyVLID: this._editForm.value.other.FrequencyVLID,
      JourVLID: this._editForm.value.other.JourVLID,
      MinFundLimit: this._editForm.value.other.MinFundLimit,
      MaxFundLimit: this._editForm.value.other.MaxFundLimit,
      DividendPolicyID: this._editForm.value.other.DividendPolicyID,
      DepositaireCentralID:this._editForm.value.other.DepositaireCentralID,
      DepositaireID: this._editForm.value.other.DepositaireID,
      CategorieFiscaleID: this._editForm.value.other.CategorieFiscaleID,
      ModeReglementID: this._editForm.value.other.ModeReglementID,
      CodeAMMC: this._editForm.value.other.CodeAMMC,
      MinCapital: this._editForm.value.other.MinCapital,
      StatutLegalID: this._editForm.value.other.StatutLegalID,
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
