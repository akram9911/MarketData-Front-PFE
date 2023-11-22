import {
  Component,
  OnInit,
  Inject,
  ChangeDetectorRef,
  ViewChild,
} from "@angular/core";
import { Bond } from "../../models/bond.model";
import { MatStepper } from "@angular/material/stepper";

import {
  AssetClass,
  BondSubClass,
  Issuer,
  Currency,
  Sector,
  Form,
  StockExchange,
  Seniority,
  Guarantor,
  CentralizingAgent,
  Country,
  AmortizationMode,
  Calendar,
  DateRolling,
  DayCount,
  Frequency,
  DayType,
  OptionStyle,
  Settlement,
  Indexation,
  Mode,
  Depositaire,
  MarketType,
  MaturityCode,
  QuantityType,
  QuotationType,
  RateType,
  RiskCategory,
  RoundingMethod,
  YieldFormula,
  SecuritySector,
  DateRollingConvention,
  QuotationNature,
  RateNature,
  RiskSecteur,
  SecteurGestion,
  ValidationStatus,
  QuotationMode,
  DepositaireCentral,
} from "../../../common/models/common-models.model";
import {
  ReferenceDateMap,
  IrregularCouponMap,
  CouponMethodMap,
  OptionTypes,
  CouponResetDaysEnumMap,
  CouponResetDaysEnum,
} from "../../../common/enums/common-eums.enum";
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormArray,
  FormControl,
} from "@angular/forms";
import {
  IssuerService,
  CentralizingAgentService,
  GuarantorService,
} from "../../../entities/services/entity.service";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";
import { BondDto, BondDtoDefaultValues } from "../../models/bond-dto.model";
import { CashflowService } from "../../services/cashflow.service";
import { forkJoin, Observable, of } from "rxjs";
import { map, startWith, takeUntil } from "rxjs/operators";
import {
  BondCashFlows,
  BondCashFlowsDto,
} from "../../models/bond-cashflow.model";
import {
  flattenObject,
  SORTSTRING,
  SHORTDATE,
} from "src/app/core/common/helpers/helpers";
import { BondService } from "../../services/bond.service";
import { STEPPER_GLOBAL_OPTIONS } from "@angular/cdk/stepper";
import { BondOptionService } from "../../services/bond-option.service";
import { BondEuropeanOptionDto } from "../../models/bond-european-option.model";
import { BondConvertibilityOptionService } from "../../services/bond-convertibility-option.service";
import { BondConvertibilityOptionsDto } from "../../models/bond-convertibility-options.model";
import { DefaultValuesService } from "../../../configuration/default-values/services/default-values.service";
import { BasicModel } from "../../../common/models/basic-model.model";
import { TermSheet } from "../../../common/models/termsheet.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { BasicTypeGetterService } from "../../../basic/services/basic-type-getter.service";
import { BasicTypes } from "../../../basic/services/basic-factory";
import { Tables, TablesMap } from "../../../common/enums/tables.enum";
import { BondSubClassService, IndexationsService } from "../../../basic/services/basic.service";
import { Tenor } from "../../../Tenors/models/tenor.model";
import { TenorService } from "../../../Tenors/services/tenor.service";
import { IndexationTenorService } from "../../../IndexationTenor/services/indexationTenor.service";
import { IndexationTenor } from "../../../IndexationTenor/models/indexationTenor.model";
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
  // Lists for general step
  assetClasses: AssetClass[] = [];
  bondSubClasses: BondSubClass[] = [];
  issuers: Issuer[] = [];
  currencies: Currency[] = [];
  sectors: Sector[] = [];
  forms: Form[] = [];
  stockExchanges: StockExchange[] = []; // place Cotation
  seniorities: Seniority[] = [];
  guarantors: Guarantor[] = [];
  centralizingAgents: CentralizingAgent[] = [];

  // Lists for Emisison step
  countries: Country[] = [];

  // Lists for Coupon step
  frequencies: Frequency[] = [];
  dateReferences = ReferenceDateMap; // ENUM
  typeCouponIrreguliers = IrregularCouponMap; // Enum
  methodesCalculCoupons = CouponMethodMap; // Enum
  amortizationModes: AmortizationMode[] = [];

  couponResetDaysList = CouponResetDaysEnumMap; // Enum

  // Lists for Conventions
  calendars: Calendar[] = [];
  dateRollings: DateRolling[] = [];
  dayCounts: DayCount[] = [];
  dayTypes: DayType[] = [];

  // Lists for Optionalité
  optionStyles: OptionStyle[] = [];

  // Lists for Convertibilité
  settelements: Settlement[] = [];

  // Lists for Cashflows
  indexations: Indexation[] = [];
  modes: Mode[] = [];

  // Lists for extra fields
  depositaires: Depositaire[] = [];
  depositairesCentral: BasicModel[] = [];
  marketTypes: MarketType[] = [];
  maturityCodes: MaturityCode[] = [];
  quotationTypes: QuotationType[] = [];
  rateTypes: RateType[] = [];
  roundingMethods: RoundingMethod[] = [];
  riskCategories: RiskCategory[] = [];
  yieldFormulas: YieldFormula[] = [];
  quantityTypes: QuantityType[] = [];

  //new fields v2
  securitySectors: SecuritySector[] = [];
  rateNatures: RateNature[] = [];
  dateRollingConventions: DateRollingConvention[] = [];
  secteurGestions: SecteurGestion[] = [];
  quotationNatures: QuotationNature[] = [];
  riskSecteurs: RiskSecteur[] = [];
  validationStatuses: ValidationStatus[] = [];
  quotationModes: QuotationMode[] = [];

  tenors : Tenor[] = [];
  allTenors : Tenor[] = [];

  indexationsTenors : IndexationTenor[] = [];

  _addForm: FormGroup;
  _generalGroup: FormGroup;
  _emissionGroup: FormGroup;
  _couponGroup: FormGroup;
  _conventionsGroup: FormGroup;
  _extrasGroup: FormGroup;
  _optionaliteGroup: FormGroup;
  _convertibiliteGroup: FormGroup;
  _cashflowGroup: FormGroup;

  errors: any;
  cashflowGenerationErrors: any;

  // submit Bond
  createdFlag = false;
  createdBond: Bond;

  // validations flags and props
  validationResponse: any;

  isFloatingIsChecked: boolean = false;
  isDeviseChanged: boolean = false;

  // AutoComplete Isin controls
  searchIssuerControl = new FormControl("");
  filteredIssuers: Observable<Issuer[]>;

  @ViewChild("stepper") stepper: MatStepper;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _bondService: BondService,
    private _bondOptionservice: BondOptionService,
    private _bondCOptionService: BondConvertibilityOptionService,
    private _cashflowService: CashflowService,
    private _issuerService: IssuerService,
    private _centralizingAgentService: CentralizingAgentService,
    private _guarantorService: GuarantorService,
    private _defaultvalueService: DefaultValuesService,
    private _basicTypeGetterService: BasicTypeGetterService,
    private _bondSubClassService: BondSubClassService,
    private _indexationsService : IndexationsService,
    private _tenorService : TenorService,
    private _indexationTenorService : IndexationTenorService,
    private _fb: FormBuilder,
    private _cdr: ChangeDetectorRef
  ) {
    super();
  }

  ngOnInit() {
    this.fillLists();
    this.initForms();
  }

  // errorsAlreadyDisplayed = false;
  // checkIfErrorsShows(): boolean {
  //   const currentIndex = this.stepper.selectedIndex;
  //   if(currentIndex == 8 && this.errorsAlreadyDisplayed){
  //     console.log(true);
  //     return true;
  //   }
  //   console.log(false);
  //   return false;
  // }

  initForms() {
    this._generalGroup = this._fb.group({
      Isin: ["", [Validators.required, ServerValidation]],
      //AssetClassID: ["", [Validators.required, ServerValidation]],
      BondSubClassID: ["", [Validators.required, ServerValidation]],
      FpctActif: [false, [ServerValidation]],
      Name: ["", [Validators.required, ServerValidation]],
      IssuerID: ["", [Validators.required, ServerValidation]],
      CurrencyID: ["", [Validators.required, ServerValidation]],
      //SectorID: ["", [Validators.required, ServerValidation]],
      FormID: ["", [ServerValidation]],
      Quotation: [false, [ServerValidation]],
      ExchangeID: ["", [Validators.required, ServerValidation]],
      SeniorityID: ["", [ServerValidation]],
      Guaranty: [false, [ServerValidation]],
      GuarantorID: [{ value: "", disabled: false }, [ServerValidation]],
      Collateral: [false, [ServerValidation]], //removed disabled rule , check edit dialog init form comment
      IsCollateralized: [false, [ServerValidation]],
      CentralizingAgentID: ["", [ServerValidation]],
      IsDematerialized: [false, [Validators.required, ServerValidation]],
    });
    this._emissionGroup = this._fb.group({
      IssueDate: ["", [Validators.required, ServerValidation]],
      MaturityDate: ["", [Validators.required, ServerValidation]],
      IsPerpetual: [false, [ServerValidation]],
      FaceValue: [100000, [Validators.required, ServerValidation]],
      IssuedAmmount: [0, [Validators.required, ServerValidation]],
      IssuedQuantity: [0, [Validators.required, ServerValidation]],
      IssuePrice: [0, [ServerValidation]],
      CountryID: ["", [Validators.required, ServerValidation]],
    });
    this._couponGroup = this._fb.group({
      CouponFrequencyID: ["", [Validators.required, ServerValidation]],
      CouponRate: [0, [Validators.required, ServerValidation]],
      IsFloating: [false, [ServerValidation]],
      IndexationRateId: ["", [ServerValidation]],
      TenorID : ["", [ServerValidation]],
      SpreadAtIssueDate: [0, [ServerValidation]],
      InterestAdjustment: [false, [ServerValidation]],
      ReferenceDate: [
        BondDtoDefaultValues.get("ReferenceDate"),
        [ServerValidation],
      ],
      IrregularCoupon: [
        BondDtoDefaultValues.get("IrregularCoupon"),
        [ServerValidation],
      ],
      InterestStartDate: ["", [ServerValidation]],
      CouponMethod: [
        BondDtoDefaultValues.get("CouponMethod"),
        [ServerValidation],
      ],
      AmortizationModeID: ["", [Validators.required, ServerValidation]],
      AmortizationFrequencyID: ["", [Validators.required, ServerValidation]],
      FirstRedemptionDate: ["", [Validators.required, ServerValidation]],
      ResetBusLagB: [BondDtoDefaultValues.get("CouponResetBusLagB"), [ServerValidation]],
      ResetInArrearB: [BondDtoDefaultValues.get("CouponResetInArrearB"),  [ServerValidation]],
      ResetDays: [{value: null, disabled: true}, [ServerValidation]],
    });
    this._conventionsGroup = this._fb.group({
      CalendarID: ["", [ServerValidation]],
      MaturityDateRollingID: ["", [ServerValidation]],
      DayCountID: ["", [Validators.required, ServerValidation]],
      DateRollingID: ["", [Validators.required, ServerValidation]],
      AccruedDayCountID: ["", [Validators.required, ServerValidation]],
      CouponRounding: [9, [ServerValidation]],
      AmortizationRounding: [9, [ServerValidation]],
      PriceRounding: [9, [ServerValidation]],
      HasExDividend: [false, [ServerValidation]],
      NumberExDvdDays: [0, [ServerValidation]],
      TypeOfExDvdDaysID: ["", [ServerValidation]],
      PaymentLag: [0, [ServerValidation]],
      TypeOfPaymentLagDaysID: ["", [ServerValidation]],
    });
    this._extrasGroup = this._fb.group({
      DepositaireID: [, [ServerValidation, Validators.required]],
      IsTaxExemption: [false, [ServerValidation]],
      FaceValueDate: [, [ServerValidation, Validators.required]],
      DelistingDate: [, [ServerValidation]],
      CurrentFaceValue: [, [ServerValidation, Validators.required]],
      IssueYield: [, [ServerValidation]],
      CapitalizationRouding: [9, [ServerValidation]],
      YieldRounding: [, [ServerValidation]],
      NominalDecimalCount: [, [ServerValidation]],
      RedemptionPrice: [100, [ServerValidation]],
      RiskPremium: [, [ServerValidation]],
      LongName: [, [ServerValidation]],
      LastCouponDate: [, [ServerValidation]],
      DateReglement: [, [ServerValidation]],
      IsSubordonne: [false, [ServerValidation, Validators.required]],
      IsDelisted: [false, [ServerValidation, Validators.required]],
      IsIndex: [false, [ServerValidation, Validators.required]],
      MarketTypeID: [null, [ServerValidation]],
      MaturityCodeID: [null, [ServerValidation]],
      // QuotationTypeID: [null, [ServerValidation]],
      RateTypeID: [null, [ServerValidation, Validators.required]],
      CouponRateRoundingMethodID: [null, [ServerValidation]],
      CapitalizationRoundingMethodID: [1, [ServerValidation]],
      YieldRoundingMethodID: [1, [ServerValidation]],
      PriceRoundingMethodID: [1, [ServerValidation]],
      AmortizationRoundingMethodID: [1, [ServerValidation]],
      RiskCategoryID: [null, [ServerValidation]],
      YieldFormulaID: [null, [Validators.required, ServerValidation]],
      QuantityTypeID: [null, [ServerValidation, Validators.required]],
      //new fields v2
      SecuritySectorID: [null, [Validators.required, ServerValidation]],
      RateNatureID: [null, [Validators.required, ServerValidation]],
      DateRollingConventionID: [null, [Validators.required, ServerValidation]],
      SecteurGestionID: [null, [ServerValidation]],
      QuotationNatureID: [null, [Validators.required, ServerValidation]],
      RiskSecteurID: [null, [ServerValidation]],
      CusipCode: [, [ServerValidation]],
      Ticker: [, [ServerValidation]],
      Tick: [100, [ServerValidation]],
      CouponPaymentBusB: [, [ServerValidation]],
      CouponPrepaidB: [, [ServerValidation]],
      StartDate: [, [ServerValidation]],
      SettleDays: [, [ServerValidation]],
      Underlying: [, [ServerValidation]],
      PrivatePlacement: [, [ServerValidation]],
      ExDividendBusB: [, [ServerValidation]],
      ValidationStatusID: [, [Validators.required, ServerValidation]],
      QuotationModeID: [, [ServerValidation]],

      DepositaireCentralID: [, [ServerValidation, Validators.required]],
    });
    this._optionaliteGroup = this._fb.group({
      IsCallable: [false, [Validators.required, ServerValidation]],
      IsPuttable: [false, [Validators.required, ServerValidation]],
      DynamicBondOptions: this._fb.array([]),
    });
    this._convertibiliteGroup = this._fb.group({
      IsConvertible: [false, [Validators.required, ServerValidation]],
      DynamicBondConvertibilityOptions: this._fb.array([]),
    });

    this._addForm = this._fb.group({
      general: this._generalGroup,
      emission: this._emissionGroup,
      coupon: this._couponGroup,
      conventions: this._conventionsGroup,
      extras: this._extrasGroup,
      optionalite: this._optionaliteGroup,
      convertibilite: this._convertibiliteGroup,
      DynamicCashflows: this._fb.array([]),
    });

    //this.validationRules();

    this._addForm.get("coupon.TenorID").disable();
  }

  validationRules() {
    this._addForm.get("coupon.IndexationRateId").disable();
    this._addForm.get("coupon.SpreadAtIssueDate").disable();
    this._addForm.get("coupon.InterestStartDate").disable();

    //general step event handlers
    this._addForm.get("general.BondSubClassID").valueChanges.subscribe((v) => {
      if (this.bondSubClasses.find((x) => x.ID === v)?.ShortName === "FPCT") {
        this._addForm.get("general.FpctActif").enable();
      } else {
        this._addForm.get("general.FpctActif").disable();
      }
    });

    this._addForm.get("general.Quotation").valueChanges.subscribe((v) => {
      if (v) {
        this._addForm.get("general.ExchangeID").enable();
      } else {
        this._addForm.get("general.ExchangeID").disable();
      }
    });
    this._addForm.get("general.Guaranty").valueChanges.subscribe((v) => {
      if (v) {
        this._addForm.get("general.GuarantorID").enable();
      } else {
        this._addForm.get("general.GuarantorID").disable();
      }
    });
    this._addForm.get("conventions.NumberExDvdDays").disable();
    this._addForm.get("conventions.TypeOfExDvdDaysID").disable();
    this._addForm
      .get("conventions.HasExDividend")
      .valueChanges.subscribe((v) => {
        if (v) {
          this._addForm.get("conventions.NumberExDvdDays").enable();
          this._addForm.get("conventions.TypeOfExDvdDaysID").enable();
        } else {
          this._addForm.get("conventions.NumberExDvdDays").disable();
          this._addForm.get("conventions.TypeOfExDvdDaysID").disable();
        }
      });
    //check comment in edit dialog init form
    /*   this._addForm
      .get("general.IsCollateralized")
      .valueChanges.subscribe((v) => {
        if (v) {
          this._addForm.get("general.Collateral").enable();
        } else {
          this._addForm.get("general.Collateral").disable();
        }
      }); */

    this._addForm
      .get("coupon.AmortizationModeID")
      .valueChanges.subscribe((v) => {
        if (
          this.amortizationModes.find((x) => x.ID === v).ShortName === "INFINE"
        ) {
          this._addForm
            .get("coupon.AmortizationFrequencyID")
            .patchValue(
              this.frequencies.find((x) => x.ShortName === "INFINE")?.ID
            );
          this._addForm.get("coupon.AmortizationFrequencyID").disable();
          this._addForm.get("coupon.FirstRedemptionDate").disable();
        } else {
          this._addForm.get("coupon.AmortizationFrequencyID").enable();
          this._addForm.get("coupon.FirstRedemptionDate").enable();
        }
      });

    this._addForm.get(".couponIsFloating").valueChanges.subscribe((v) => {
      if (v) {
        this._addForm.get("coupon.IndexationRateId").enable();
        this._addForm.get("coupon.SpreadAtIssueDate").enable();
        this._addForm.get("coupon.CouponRate").disable();
      } else {
        this._addForm.get("coupon.IndexationRateId").disable();
        this._addForm.get("coupon.SpreadAtIssueDate").disable();
        this._addForm.get("coupon.CouponRate").enable();
      }
    });
    this._addForm
      .get("coupon.InterestAdjustment")
      .valueChanges.subscribe((v) => {
        if (v) {
          this._addForm.get("coupon.InterestStartDate").enable();
        } else {
          this._addForm.get("coupon.InterestStartDate").disable();
        }
      });
    // events

    this._emissionGroup.controls.FaceValue.valueChanges.subscribe((v) => {
      this._emissionGroup.patchValue({
        IssuedAmmount: v * this._emissionGroup.controls.IssuedQuantity.value,
      });
    });

    this._emissionGroup.controls.IssuedQuantity.valueChanges.subscribe((v) => {
      this._emissionGroup.patchValue({
        IssuedAmmount: v * this._emissionGroup.controls.FaceValue.value,
      });
    });
  }

  fillLists() {
    this._defaultvalueService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          res
            .filter((x) => x.Tables == TablesMap.get(Tables.Bonds))
            .map((x) => {
              BondDtoDefaultValues.set(x.Navfields + "ID", x.DefaultValue);
            });
          this.loadValues();
        },
        (err) => {
          this.loadValues();
        }
      );
  }

  onIndexationRateChange() {
    let tenorSelection : Tenor[] = [];
    let item : number[] = [];
    this.tenors = [];
    this.indexationsTenors.filter(x => x.IndexationID == this._couponGroup.controls["IndexationRateId"].value).map(({TenorID}) => item.push(TenorID));
    if (item.length > 0)
    {
      this.allTenors.map((tenor) => {
        if(item.includes(tenor.ID))
        {
          this.tenors.push(tenor);
        }
      });

      if (this.tenors.length > 0)
      this._addForm.get("coupon.TenorID").enable();
      else
      {
        this.tenors = [];
        this._addForm.get("coupon.TenorID").disable();
        this._couponGroup.patchValue({
          TenorID : null
        });
      }
    }
    else
    {
      this.tenors = [];
      this._addForm.get("coupon.TenorID").disable();
      this._couponGroup.patchValue({
        TenorID : null
      });
    }
  }

  loadValues() {
    this._issuerService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.issuers = res.sort(SORTSTRING);
        this.filteredIssuers = this.searchIssuerControl.valueChanges.pipe(
          startWith(""),
          map((value) => this._filterIssuers(value))
        );
        this.searchIssuerControl.patchValue(
          this.issuers.find(
            (x) => x.ShortName == BondDtoDefaultValues.get("IssuerID")
          )
        );
        // This is redundant just for the sake of kepping the integrity of the general form group, it has nothing todo with the form value, because the the issuer ID is taken from the autocomplete form control.
        this._generalGroup.patchValue({
          IssuerID: this.issuers.find(
            (x) => x.ShortName == BondDtoDefaultValues.get("IssuerID")
          )?.ID,
        });
      });
    this._guarantorService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.guarantors = res;
        this._generalGroup.patchValue({
          GuarantorID: this.guarantors.find(
            (x) => x.ShortName == BondDtoDefaultValues.get("GuarantorID")
          )?.ID,
        });
      });
    this._centralizingAgentService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.centralizingAgents = res;
        this._generalGroup.patchValue({
          CentralizingAgentID: this.centralizingAgents.find(
            (x) =>
              x.ShortName == BondDtoDefaultValues.get("CentralizingAgentID")
          )?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.AssetClasses)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.assetClasses = res));
    this._bondSubClassService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.bondSubClasses = (res as BondSubClass[]).filter(
          (x) => x.Category == "Bond"
        );
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Currencies)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.currencies = res;
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Forms)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.forms = res;
        this._generalGroup.patchValue({
          FormID: this.forms.find(
            (x) => x.ShortName == BondDtoDefaultValues.get("FormID")
          )?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.StockExchange)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.stockExchanges = res;
        this._generalGroup.patchValue({
          ExchangeID: this.stockExchanges.find(
            (x) => x.ShortName == BondDtoDefaultValues.get("ExchangeID")
          )?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Seniorities)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.seniorities = res;
        this._generalGroup.patchValue({
          SeniorityID: this.seniorities.find(
            (x) => x.ShortName == BondDtoDefaultValues.get("SeniorityID")
          )?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Countries)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.countries = res;
        this._emissionGroup.patchValue({
          CountryID: this.countries.find(
            (x) => x.ShortName == BondDtoDefaultValues.get("CountryID")
          )?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Frequency)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.frequencies = res;
        this._couponGroup.patchValue({
          CouponFrequencyID: this.frequencies.find(
            (x) => x.ShortName == BondDtoDefaultValues.get("CouponFrequencyID")
          ).ID,
          AmortizationFrequencyID: this.frequencies.find(
            (x) =>
              x.ShortName == BondDtoDefaultValues.get("AmortizationFrequencyID")
          )?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.AmortizationModes)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.amortizationModes = res;
        this._couponGroup.patchValue({
          AmortizationModeID: this.amortizationModes.find(
            (x) => x.ShortName == BondDtoDefaultValues.get("AmortizationModeID")
          )?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.Calendar)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.calendars = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.DateRolling)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.dateRollings = res;
        this._conventionsGroup.patchValue({
          MaturityDateRollingID: this.dateRollings.find(
            (x) =>
              x.ShortName == BondDtoDefaultValues.get("MaturityDateRollingID")
          ).ID,
          DateRollingID: this.dateRollings.find(
            (x) => x.ShortName == BondDtoDefaultValues.get("DateRollingID")
          )?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.DayCount)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.dayCounts = res;
        this._conventionsGroup.patchValue({
          DayCountID: this.dayCounts.find(
            (x) => x.ShortName == BondDtoDefaultValues.get("DayCountID")
          ).ID,
          AccruedDayCountID: this.dayCounts.find(
            (x) => x.ShortName == BondDtoDefaultValues.get("AccruedDayCountID")
          )?.ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.DayType)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.dayTypes = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.OptionStyles)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.optionStyles = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.Settlements)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.settelements = res));
    this._indexationsService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.indexations = res as Indexation[]));
    this._indexationTenorService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.indexationsTenors = res));
    this._tenorService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.allTenors = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.Modes)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.modes = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.Depositaire)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.depositaires = res));

      this._basicTypeGetterService
      .getAll(BasicTypes.DepositaireCentral)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.depositairesCentral = res));

    this._basicTypeGetterService
      .getAll(BasicTypes.MarketType)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.marketTypes = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.MaturityCode)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.maturityCodes = res));

    this._basicTypeGetterService
      .getAll(BasicTypes.QuantityType)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.quotationTypes = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.RateType)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.rateTypes = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.RoundingMethod)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.roundingMethods = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.RiskCategory)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.riskCategories = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.YieldFormula)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.yieldFormulas = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.QuantityType)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.quantityTypes = res));

    this._basicTypeGetterService
      .getAll(BasicTypes.SecuritySector)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.securitySectors = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.RateNature)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.rateNatures = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.DateRollingConvention)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.dateRollingConventions = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.SecteurGestion)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.secteurGestions = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.QuotationNature)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.quotationNatures = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.RiskSecteur)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.riskSecteurs = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.ValidationStatus)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.validationStatuses = res;
        this._extrasGroup.patchValue({
          ValidationStatusID: this.validationStatuses.find(
            (x) => x.ShortName == BondDtoDefaultValues.get("ValidationStatusID")
          ).ID,
        });
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.QuotationModes)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.quotationModes = res));
  }

  // Form Array Getters
  get DynamicBondOptions() {
    return this._optionaliteGroup.controls.DynamicBondOptions as FormArray;
  }
  get DynamicBondConvertibilityOptions() {
    return this._convertibiliteGroup.controls
      .DynamicBondConvertibilityOptions as FormArray;
  }
  get DynamicCashflows() {
    return this._addForm.controls.DynamicCashflows as FormArray;
  }

  addBondOption() {
    this.DynamicBondOptions.push(
      this._fb.group({
        general: this._fb.group({
          OptionType: ["", [Validators.required, ServerValidation]],
          StartDate: ["", [Validators.required, ServerValidation]],
          EndDate: ["", [Validators.required, ServerValidation]],
          Strike: ["", [Validators.required, ServerValidation]],
          OptionStyleID: ["", [Validators.required, ServerValidation]],
        }),
        conventions: this._fb.group({
          OptionFrequencyID: ["", [Validators.required, ServerValidation]],
          DateRollingID: ["", [Validators.required, ServerValidation]],
          NotificationPeriod: ["", [Validators.required, ServerValidation]],
          DayTypeID: ["", [ServerValidation]],
        }),
      })
    );
  }

  deleteBondOption(i: number) {
    this.DynamicBondOptions.removeAt(i);
  }

  addBondConvertibilityOption() {
    this.DynamicBondConvertibilityOptions.push(
      this._fb.group({
        general: this._fb.group({
          StartDate: ["", [Validators.required, ServerValidation]],
          EndDate: ["", [Validators.required, ServerValidation]],
          ConvertedSecurityAssetClassID: [
            "",
            [Validators.required, ServerValidation],
          ],
          ConvertedSecurityIsin: ["", [Validators.required, ServerValidation]],
          ConversionRatio: [0, [Validators.required, ServerValidation]],
          AccruedOnConversion: [false, [Validators.required, ServerValidation]],
        }),
        option: this._fb.group({
          ConversionTypeID: ["", [Validators.required, ServerValidation]],
          ConversionFrequencyID: ["", [Validators.required, ServerValidation]],
          SettlementID: ["", [Validators.required, ServerValidation]],
          DateRollingID: ["", [Validators.required, ServerValidation]],
          NotificationPeriod: [0, [Validators.required, ServerValidation]],
          DayTypeID: ["", [ServerValidation]],
        }),
      })
    );
  }

  deleteBondConvertibilityOption(i: number) {
    this.DynamicBondConvertibilityOptions.removeAt(i);
  }

  addCashflow(V?: BondCashFlows) {
    this.DynamicCashflows.push(
      this._fb.group({
        periode_montant: this._fb.group({
          PeriodStart: [
            V ? V.PeriodStart : "",
            [Validators.required, ServerValidation],
          ],
          PeriodEnd: [
            V ? V.PeriodEnd : "",
            [Validators.required, ServerValidation],
          ],
          PaymentDate: [
            V ? V.PaymentDate : "",
            [Validators.required, ServerValidation],
          ],
          InterestCashFlow: [
            V ? V.InterestCashFlow : "",
            [Validators.required, ServerValidation],
          ],
          RedemptionCashFlow: [
            V ? V.RedemptionCashFlow : "",
            [Validators.required, ServerValidation],
          ],
          ReimbursedNominal: [
            V ? V.ReimbursedNominal : "",
            [Validators.required, ServerValidation],
          ],
          RemainingNominal: [
            V ? V.RemainingNominal : "",
            [Validators.required, ServerValidation],
          ],
        }),
        fixing_taux: this._fb.group({
          FixStart: [V ? V.FixStart : "", [ServerValidation]],
          FixEnd: [V ? V.FixEnd : "", [ServerValidation]],
          ModeID: [V ? V.ModeID : "", [ServerValidation]],
          AdditiveMargin: [V ? V.AdditiveMargin : 0, [ServerValidation]],
          MultiplicativeMargin: [
            V ? V.MultiplicativeMargin : "",
            [ServerValidation],
          ],
          Cap: [V ? V.Cap : "", [ServerValidation]],
          Floor: [V ? V.Floor : "", [ServerValidation]],
          EffectiveRate: [V ? V.EffectiveRate : 0, [ServerValidation]],
          ResetFrequencyID: [V ? V.ResetFrequencyID : "", [ServerValidation]],
        }),
      })
    );
  }

  generateCashflow() {
    this.cashflowGenerationErrors = null;
    this._cashflowService
      .Generate(this.getValueFromForm())
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          res.forEach((cf) => {
            this.addCashflow(cf);
          });
        },
        (err) => {
          this.cashflowGenerationErrors = err;
        }
      );
  }

  addYears(date, years, step) {
    date.setFullYear(date.getFullYear() + step * years);
    return date;
  }

  deleteCashflow(i: number) {
    this.DynamicCashflows.removeAt(i);
  }

  getValueFromCashflowForm() {
    const vs = this.DynamicCashflows.value.map((element) => {
      return flattenObject(element);
    });
  }

  prospectus: TermSheet;
  // Upload prospectus
  onFileChange(event) {
    const reader = new FileReader();

    if (event.target.files && event.target.files.length) {
      const [file] = event.target.files;
      reader.readAsArrayBuffer(file);
      const fileByteArray = [];

      reader.onload = () => {
        const arr = new Uint8Array(reader.result as ArrayBuffer);
        for (let i = 0; i < arr.length; i++) {
          fileByteArray.push(arr[i]);
        }
        this.prospectus = new TermSheet(fileByteArray);
        this.prospectus.InformationDocName = file.name;
      };
    }
  }

  loading = false;

  submit() {
    this.loading = true;
    this.errors = null;
    const valueFromForm = this.getValueFromForm();
    if(!valueFromForm.IsFloating){
      valueFromForm.CouponResetBusLagB=null;
      valueFromForm.CouponResetInArrearB=null;
      valueFromForm.CouponResetDays=null;
    }
    this._bondService
      .Add(valueFromForm)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.createdBond = res;
          const obs = [
            this._bondOptionservice.AddItems(
              this.getBondOptionsFromForm(this.createdBond.ID)
            ),
            this._bondCOptionService.AddItems(
              this.getBondConvertibilityFromForm(this.createdBond.ID)
            ),
            this._cashflowService.AddItems(
              this.getBondCashflowsFromForm(this.createdBond.ID)
            ),
          ];
          if (obs.length === 0) {
            this.createdFlag = true;
            this.errors = null;
            this.loading = false;
          }
          forkJoin(obs)
            .pipe(takeUntil(this._destroyed$))
            .subscribe(
              (res) => {
                this.createdFlag = true;
                this.errors = null;
                this.loading = false;
              },
              (err) => {
                this.errors = err.message;
                this.loading = false;
              }
            );
        },
        (err) => {
          this.errors = err.message;
          this.loading = false;
          this.matchErrorsWithFormControls();
        }
      );
  }

  updateCalendarValue() {
    switch (this._generalGroup.controls["CurrencyID"].value) {
      case 2:
        this._conventionsGroup.get("CalendarID").patchValue(3);
        break;
      case 4:
        this._conventionsGroup.get("CalendarID").patchValue(4);
        break;
      case 5:
        this._conventionsGroup.get("CalendarID").patchValue(1);
        break;
      default:
        this._conventionsGroup.get("CalendarID").patchValue(null);
        break;
    }
  }

  updateCouponResetDaysValue() {
    switch (this._generalGroup.controls["CurrencyID"].value) {
      case 5:
        this._couponGroup.get("ResetDays").patchValue(CouponResetDaysEnum.Days5);
        break;
      default:
        this._couponGroup.get("ResetDays").patchValue(CouponResetDaysEnum.Days0);
        break;
    }
  }

  currencyOnChangeValue(){
    this.updateCalendarValue();
    this.updateCouponResetDaysValue();
 
}

IsFloatingOnChangeValue() {
  if (this._couponGroup.controls["IsFloating"].value) {
    this.isFloatingIsChecked=true;
  }else{
    this.isFloatingIsChecked=false;
  }
  if (this.isFloatingIsChecked) {
    if (!this._couponGroup.controls["ResetDays"].value) {
      this.updateCouponResetDaysValue();
    }
    if (this._couponGroup.controls["ResetBusLagB"].value==null) {
      this._couponGroup.get("ResetBusLagB").patchValue(BondDtoDefaultValues.get("CouponResetBusLagB"));
    }
    if (this._couponGroup.controls["ResetInArrearB"].value==null) {
      this._couponGroup.get("ResetInArrearB").patchValue(BondDtoDefaultValues.get("CouponResetInArrearB"));
    }
  }
}

  // flags to detect changes in dynamics form arrays
  bondOptionsValidationchangedFlag = false;
  bondConvertibilityOptionsValidationchangedFlag = false;
  bondCashflowsValidationchangedFlag = false;

  valider() {
    if (
      !this.bondOptionsValidationchangedFlag &&
      !this.bondConvertibilityOptionsValidationchangedFlag &&
      !this.bondCashflowsValidationchangedFlag
    ) {
      this.DynamicBondOptions.valueChanges.subscribe(
        (res) => (this.bondOptionsValidationchangedFlag = true)
      );
      this.DynamicBondConvertibilityOptions.valueChanges.subscribe(
        (res) => (this.bondConvertibilityOptionsValidationchangedFlag = true)
      );
      this.DynamicCashflows.valueChanges.subscribe((res) => {
        this.bondCashflowsValidationchangedFlag = true;
      });
    }

    const bond = this.getValueFromForm();
    this._bondService
      .Edit(this.createdBond.ID, bond)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        bond.IsValid = true;

        const optionsObs: Observable<any>[] = [];
        if (this.bondOptionsValidationchangedFlag) {
          optionsObs.push(
            this._bondOptionservice.AddItems(
              this.getBondOptionsFromForm(this.createdBond.ID)
            )
          );
        }
        if (this.bondConvertibilityOptionsValidationchangedFlag) {
          optionsObs.push(
            this._bondCOptionService.AddItems(
              this.getBondConvertibilityFromForm(this.createdBond.ID)
            )
          );
        }
        if (this.bondCashflowsValidationchangedFlag) {
          optionsObs.push(
            this._cashflowService.AddItems(
              this.getBondCashflowsFromForm(this.createdBond.ID)
            )
          );
        }

        optionsObs.push(of(1)); // the Bond options, convertibility and cashflows could be all empty at some point, and forkjoin needs at least on obesrvable to execute, so we add this empty obervable to garantee that we will have at least one observable to execute .
        forkJoin(optionsObs)
          .pipe(takeUntil(this._destroyed$))
          .subscribe(
            (res) => {
              this._bondService.Edit(this.createdBond.ID, bond).subscribe(
                (res) => {
                  this.validationResponse = res;
                  this.dialogRef.close({
                    status: DialogResponseStatus.Success,
                  } as DialogResponse);
                },
                (err) => {
                  this.errors = err;
                }
              );
            },
            (err) => {
              this.errors = err;
            },
            () => {
              // complete callback in both cases (success / error) to invalidate the options flags
              this.bondOptionsValidationchangedFlag = false;
              this.bondConvertibilityOptionsValidationchangedFlag = false;
              this.bondCashflowsValidationchangedFlag = false;
            }
          );
      });
  }

  // Form Value Getters
  getValueFromForm() {
    //  return new BondDto(flattenObject(this._addForm.value))
    const addFormRawValue = this._addForm.getRawValue();
    if (this.prospectus) {
      this.prospectus.Isin = addFormRawValue.general.Isin;
    }
    return new BondDto({
      Isin: addFormRawValue.general.Isin,
      //AssetClassID: addFormRawValue.general.AssetClassID,
      BondSubClassID: addFormRawValue.general.BondSubClassID,
      FpctActif: addFormRawValue.general.FpctActif,
      Name: addFormRawValue.general.Name,
      IssuerID: this.searchIssuerControl.value?.ID, // Autocomplete form control
      CurrencyID: addFormRawValue.general.CurrencyID,
      //SectorID: addFormRawValue.general.SectorID,
      FormID: addFormRawValue.general.FormID,
      Quotation: addFormRawValue.general.Quotation,
      ExchangeID: addFormRawValue.general.ExchangeID,
      SeniorityID: addFormRawValue.general.SeniorityID,
      IndexationRateId: addFormRawValue.coupon.IndexationRateId,
      TenorID: addFormRawValue.coupon.TenorID,
      Guaranty: addFormRawValue.general.Guaranty,
      GuarantorID: addFormRawValue.general.GuarantorID,
      Collateral: addFormRawValue.general.Collateral,
      CentralizingAgentID: addFormRawValue.general.CentralizingAgentID,
      IsDematerialized: addFormRawValue.general.IsDematerialized,
      IssueDate: SHORTDATE(addFormRawValue.emission.IssueDate),
      MaturityDate: SHORTDATE(addFormRawValue.emission.MaturityDate),
      IsPerpetual: addFormRawValue.emission.IsPerpetual,
      FaceValue: addFormRawValue.emission.FaceValue,
      IssuedAmmount: addFormRawValue.emission.IssuedAmmount,
      IssuedQuantity: addFormRawValue.emission.IssuedQuantity,
      SpreadAtIssueDate: addFormRawValue.emission.SpreadAtIssueDate,
      IssuePrice: addFormRawValue.emission.IssuePrice,
      CountryID: addFormRawValue.emission.CountryID,
      CouponFrequencyID: addFormRawValue.coupon.CouponFrequencyID,
      CouponRate: addFormRawValue.coupon.CouponRate,
      IsFloating: addFormRawValue.coupon.IsFloating,
      InterestAdjustment: addFormRawValue.coupon.InterestAdjustment,
      ReferenceDate: addFormRawValue.coupon.ReferenceDate,
      IrregularCoupon: addFormRawValue.coupon.IrregularCoupon,
      InterestStartDate: SHORTDATE(addFormRawValue.coupon.InterestStartDate),
      CouponMethod: addFormRawValue.coupon.CouponMethod,
      AmortizationModeID: addFormRawValue.coupon.AmortizationModeID,
      AmortizationFrequencyID: addFormRawValue.coupon.AmortizationFrequencyID,
      FirstRedemptionDate: SHORTDATE(
        addFormRawValue.coupon.FirstRedemptionDate
      ),
      CouponResetBusLagB:addFormRawValue.coupon.ResetBusLagB,
      CouponResetInArrearB:addFormRawValue.coupon.ResetInArrearB,
      CouponResetDays:addFormRawValue.coupon.ResetDays,
      CalendarID: addFormRawValue.conventions.CalendarID,
      MaturityDateRollingID: addFormRawValue.conventions.MaturityDateRollingID,
      DayCountID: addFormRawValue.conventions.DayCountID,
      DateRollingID: addFormRawValue.conventions.DateRollingID,
      AccruedDayCountID: addFormRawValue.conventions.AccruedDayCountID,
      CouponRounding: addFormRawValue.conventions.CouponRounding,
      AmortizationRounding: addFormRawValue.conventions.AmortizationRounding,
      PriceRounding: addFormRawValue.conventions.PriceRounding,
      HasExDividend: addFormRawValue.conventions.HasExDividend,
      NumberExDvdDays: addFormRawValue.conventions.NumberExDvdDays,
      TypeOfExDvdDaysID: addFormRawValue.conventions.TypeOfExDvdDaysID,
      PaymentLag: addFormRawValue.conventions.PaymentLag,
      TypeOfPaymentLagDaysID:
        addFormRawValue.conventions.TypeOfPaymentLagDaysID,
      IsCallable: this._optionaliteGroup.value.IsCallable,
      IsPuttable: this._optionaliteGroup.value.IsPuttable,
      IsConvertible: this._convertibiliteGroup.value.IsConvertible,
      TermSheet: this.prospectus,

      DepositaireID: this._extrasGroup.value.DepositaireID,
      IsTaxExemption: this._extrasGroup.value.IsTaxExemption,
      FaceValueDate: SHORTDATE(this._extrasGroup.value.FaceValueDate),
      DelistingDate: SHORTDATE(this._extrasGroup.value.DelistingDate),
      CurrentFaceValue: this._extrasGroup.value.CurrentFaceValue,
      IssueYield: this._extrasGroup.value.IssueYield,
      CapitalizationRouding: this._extrasGroup.value.CapitalizationRouding,
      YieldRounding: this._extrasGroup.value.YieldRounding,
      NominalDecimalCount: this._extrasGroup.value.NominalDecimalCount,
      RedemptionPrice: this._extrasGroup.value.RedemptionPrice,
      RiskPremium: this._extrasGroup.value.RiskPremium,
      LongName: this._extrasGroup.value.LongName,
      LastCouponDate: SHORTDATE(this._extrasGroup.value.LastCouponDate),
      DateReglement: SHORTDATE(this._extrasGroup.value.DateReglement),
      IsSubordonne: this._extrasGroup.value.IsSubordonne,
      IsDelisted: this._extrasGroup.value.IsDelisted,
      IsIndex: this._extrasGroup.value.IsIndex,
      MarketTypeID: this._extrasGroup.value.MarketTypeID,
      MaturityCodeID: this._extrasGroup.value.MaturityCodeID,
      // QuotationTypeID: this._extrasGroup.value.QuotationTypeID
      RateTypeID: this._extrasGroup.value.RateTypeID,
      CouponRateRoundingMethodID:
        this._extrasGroup.value.CouponRateRoundingMethodID,
      CapitalizationRoundingMethodID:
        this._extrasGroup.value.CapitalizationRoundingMethodID,
      YieldRoundingMethodID: this._extrasGroup.value.YieldRoundingMethodID,
      PriceRoundingMethodID: this._extrasGroup.value.PriceRoundingMethodID,
      AmortizationRoundingMethodID:
        this._extrasGroup.value.AmortizationRoundingMethodID,
      RiskCategoryID: this._extrasGroup.value.RiskCategoryID,
      YieldFormulaID: this._extrasGroup.value.YieldFormulaID,
      QuantityTypeID: this._extrasGroup.value.QuantityTypeID,
      SecuritySectorID: this._extrasGroup.value.SecuritySectorID,
      RateNatureID: this._extrasGroup.value.RateNatureID,
      DateRollingConventionID: this._extrasGroup.value.DateRollingConventionID,
      SecteurGestionID: this._extrasGroup.value.SecteurGestionID,
      QuotationNatureID: this._extrasGroup.value.QuotationNatureID,
      RiskSecteurID: this._extrasGroup.value.RiskSecteurID,
      CusipCode: this._extrasGroup.value.CusipCode,
      Ticker: this._extrasGroup.value.Ticker,
      Tick: this._extrasGroup.value.Tick,
      CouponPaymentBusB: this._extrasGroup.value.CouponPaymentBusB,
      CouponPrepaidB: this._extrasGroup.value.CouponPrepaidB,
      StartDate: SHORTDATE(this._extrasGroup.value.StartDate),
      SettleDays: this._extrasGroup.value.SettleDays,
      Underlying: this._extrasGroup.value.Underlying,
      PrivatePlacement: this._extrasGroup.value.PrivatePlacement,
      ExDividendBusB: this._extrasGroup.value.ExDividendBusB,
      ValidationStatusID: this._extrasGroup.value.ValidationStatusID,
      DepositaireCentralID:this._extrasGroup.value.DepositaireCentralID
    });
  }
  getBondOptionsFromForm(bondId: number): BondEuropeanOptionDto[] {
    return this.DynamicBondOptions.value.map((bondOption) => {
      return new BondEuropeanOptionDto({
        BondID: bondId,
        OptionType: bondOption.general.OptionType,
        StartDate: SHORTDATE(bondOption.general.StartDate),
        EndDate: SHORTDATE(bondOption.general.EndDate),
        Strike: bondOption.general.Strike,
        OptionStyleID: bondOption.general.OptionStyleID,
        OptionFrequencyID: bondOption.conventions.OptionFrequencyID,
        DateRollingID: bondOption.conventions.DateRollingID,
        NotificationPeriod: bondOption.conventions.NotificationPeriod,
        DayTypeID: bondOption.conventions.DayTypeID,
      });
    });
  }
  getBondConvertibilityFromForm(
    bondId: number
  ): BondConvertibilityOptionsDto[] {
    return this.DynamicBondConvertibilityOptions.value.map(
      (bondConvertibility) => {
        return new BondConvertibilityOptionsDto({
          BondID: bondId,
          StartDate: SHORTDATE(bondConvertibility.general.StartDate),
          EndDate: SHORTDATE(bondConvertibility.general.EndDate),
          ConvertedSecurityAssetClassID:
            bondConvertibility.general.ConvertedSecurityAssetClassID,
          ConvertedSecurityIsin:
            bondConvertibility.general.ConvertedSecurityIsin,
          ConversionRatio: bondConvertibility.general.ConversionRatio,
          AccruedOnConversion: bondConvertibility.general.AccruedOnConversion,
          ConversionTypeID: bondConvertibility.option.ConversionTypeID,
          ConversionFrequencyID:
            bondConvertibility.option.ConversionFrequencyID,
          SettlementID: bondConvertibility.option.SettlementID,
          DateRollingID: bondConvertibility.option.DateRollingID,
          NotificationPeriod: bondConvertibility.option.NotificationPeriod,
          DayTypeID: bondConvertibility.option.DayTypeID,
        });
      }
    );
  }
  getBondCashflowsFromForm(bondId: number): BondCashFlowsDto[] {
    return this.DynamicCashflows.value.map((cashflow) => {
      return new BondCashFlowsDto({
        BondID: bondId,
        PeriodStart: SHORTDATE(cashflow.periode_montant.PeriodStart),
        PeriodEnd: SHORTDATE(cashflow.periode_montant.PeriodEnd),
        PaymentDate: SHORTDATE(cashflow.periode_montant.PaymentDate),
        InterestCashFlow: cashflow.periode_montant.InterestCashFlow,
        RedemptionCashFlow: cashflow.periode_montant.RedemptionCashFlow,
        ReimbursedNominal: cashflow.periode_montant.ReimbursedNominal,
        RemainingNominal: cashflow.periode_montant.RemainingNominal,
        FixStart: SHORTDATE(cashflow.fixing_taux.FixStart),
        FixEnd: SHORTDATE(cashflow.fixing_taux.FixEnd),
        ModeID: cashflow.fixing_taux.ModeID,
        AdditiveMargin: cashflow.fixing_taux.AdditiveMargin,
        MultiplicativeMargin: cashflow.fixing_taux.MultiplicativeMargin,
        Cap: cashflow.fixing_taux.Cap,
        Floor: cashflow.fixing_taux.Floor,
        EffectiveRate: cashflow.fixing_taux.EffectiveRate,
        ResetFrequencyID: cashflow.fixing_taux.ResetFrequencyID,
      });
    });
  }

  getTypeOptions() {
    const optionTypes = new Map<string, number>();
    if (this._optionaliteGroup.value.IsCallable) {
      optionTypes.set("Call", OptionTypes.Call);
    }
    if (this._optionaliteGroup.value.IsPuttable) {
      optionTypes.set("Put", OptionTypes.Put);
    }
    return optionTypes;
  }
  showOptions() {
    return (
      this._optionaliteGroup.value.IsCallable ||
      this._optionaliteGroup.value.IsPuttable
    );
  }

  showConvertibilityOptions() {
    return this._convertibiliteGroup.value.IsConvertible;
  }

  // Autocomplete filtering method
  private _filterIssuers(value: string | Issuer): Issuer[] {
    if (typeof value == "string") {
      const filterValue = value.toLowerCase();
      return this.issuers.filter((x) =>
        x.ShortName.toLowerCase().includes(filterValue)
      );
    } else {
      this._generalGroup.patchValue({
        IssuerID: value.ID,
      });
    }
  }
  resetIssuers() {
    this.searchIssuerControl.patchValue("");
  }
  // display function for autocomplete label
  displayFn(e: Issuer): string | undefined {
    return e?.ShortName;
  }

  getLabelFromArray(id: number, arr: BasicModel[]): BasicModel {
    return arr.find((x) => x.ID == id);
  }

  matchErrorsWithFormControls() {
    Object.keys(this.errors).map((key) => {
      if (
        [
          "Isin",
          "AssetClassID",
          "BondSubClassID",
          "FpctActif",
          "Name",
          "IssuerID",
          "CurrencyID",
          "SectorID",
          "FormID",
          "Quotation",
          "ExchangeID",
          "SeniorityID",
          "Guaranty",
          "GuarantorID",
          "Collateral",
          "CentralizingAgentID",
          "IsDematerialized",
        ].includes(key)
      ) {
        this._generalGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      } else if (
        [
          "IssueDate",
          "MaturityDate",
          "IsPerpetual",
          "FaceValue",
          "IssuedAmmount",
          "IssuedQuantity",
          "SpreadAtIssueDate",
          "IssuePrice",
          "CountryID",
        ].includes(key)
      ) {
        this._emissionGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      } else if (
        [
          "CouponFrequencyID",
          "CouponRate",
          "IsFloating",
          "InterestAdjustment",
          "ReferenceDate",
          "IrregularCoupon",
          "InterestStartDate",
          "IndexationRateId",
          "TenorID",
          "CouponMethod",
          "AmortizationModeID",
          "AmortizationFrequencyID",
          "FirstRedemptionDate",
          "ResetBusLagB",
          "ResetInArrearB",
          "ResetDays"
        ].includes(key)
      ) {
        this._couponGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      } else if (
        [
          "CalendarID",
          "MaturityDateRollingID",
          "DayCountID",
          "DateRollingID",
          "AccruedDayCountID",
          "CouponRounding",
          "AmortizationRounding",
          "PriceRounding",
          "HasExDividend",
          "NumberExDvdDays",
          "TypeOfExDvdDaysID",
          "PaymentLag",
          "TypeOfPaymentLagDaysID",
        ].includes(key)
      ) {
        this._conventionsGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      } else if (
        [
          "CalendarID",
          "MaturityDateRollingID",
          "DayCountID",
          "DateRollingID",
          "AccruedDayCountID",
          "CouponRounding",
          "AmortizationRounding",
          "PriceRounding",
          "HasExDividend",
          "NumberExDvdDays",
          "TypeOfExDvdDaysID",
          "PaymentLag",
          "TypeOfPaymentLagDaysID",
        ].includes(key)
      ) {
        this._couponGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      } else if (
        [
          "DepositaireID",
          "IsTaxExemption",
          "FaceValueDate",
          "DelistingDate",
          "CurrentFaceValue",
          "IssueYield",
          "CapitalizationRouding",
          "YieldRounding",
          "NominalDecimalCount",
          "RedemptionPrice",
          "RiskPremium",
          "LongName",
          "LastCouponDate",
          "DateReglement",
          "IsSubordonne",
          "IsDelisted",
          "IsIndex",
          "MarketTypeID",
          "MaturityCodeID",
          // "QuotationTypeID",
          "RateTypeID",
          "CouponRateRoundingMethodID",
          "CapitalizationRoundingMethodID",
          "YieldRoundingMethodID",
          "PriceRoundingMethodID",
          "AmortizationRoundingMethodID",
          "RiskCategoryID",
          "YieldFormulaID",
          "QuantityTypeID",
          "SecuritySectorID",
          "RateNatureID",
          "DateRollingConventionID",
          "SecteurGestionID",
          "QuotationNatureID",
          "RiskSecteurID",
          "CusipCode",
          "Ticker",
          "Tick",
          "CouponPaymentBusB",
          "CouponPrepaidB",
          "StartDate",
          "SettleDays",
          "Underlying",
          "PrivatePlacement",
          "ExDividendBusB",
          "DepositaireCentralID"
        ].includes(key)
      ) {
        this._extrasGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      } else if (["IsCallable", "IsPuttable"].includes(key)) {
        this._optionaliteGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      } else if (["IsConvertible"].includes(key)) {
        this._convertibiliteGroup.controls[key].setErrors({
          ServerValidation: true,
        });
      }
    });
    this._cdr.detectChanges();
  }

  onNoClick() {
    this.dialogRef.close({ status: DialogResponseStatus.Cancel });
  }

  flattenErrors(obj) {
    return Object.keys(obj).map((x) => obj[x]);
  }
}
