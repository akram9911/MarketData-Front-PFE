import { Component, OnInit, Inject, ChangeDetectorRef } from "@angular/core";
import { Bond } from "../../models/bond.model";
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
} from "../../../common/models/common-models.model";
import {
  ReferenceDateMap,
  IrregularCouponMap,
  CouponMethodMap,
  OptionTypes,
} from "../../../common/enums/common-eums.enum";
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormArray,
  FormControl,
} from "@angular/forms";
import {
  AssetClassesService,
  BondSubClassService,
  CurrenciesService,
  SectorsService,
  FormsService,
  StockExchangeService,
  SenioritiesService,
  CountriesService,
  FrequencyService,
  AmortizationModesService,
  CalendarService,
  DateRollingService,
  DayCountService,
  DayTypeService,
  OptionStylesService,
  SettlementsService,
  IndexationsService,
  ModesService,
} from "../../../basic/services/basic.service";
import {
  EntityService,
  IssuerService,
  CentralizingAgentService,
  GuarantorService,
} from "../../../entities/services/entity.service";
import { ServerValidation } from "../../../corporate-action/dialogs/add/add.component";
import { BondDto, BondDtoDefaultValues } from "../../models/bond-dto.model";
import { CashflowService } from "../../services/cashflow.service";
import { merge, forkJoin, Observable, of } from "rxjs";
import {
  map,
  every,
  mergeAll,
  concatAll,
  startWith,
  takeUntil,
} from "rxjs/operators";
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
import {
  BondEuropeanOptionDto,
  BondEuropeanOption,
} from "../../models/bond-european-option.model";
import { BondConvertibilityOptionService } from "../../services/bond-convertibility-option.service";
import {
  BondConvertibilityOptions,
  BondConvertibilityOptionsDto,
} from "../../models/bond-convertibility-options.model";
import { BasicModel } from "../../../common/models/basic-model.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";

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

  _editForm: FormGroup;
  _generalGroup: FormGroup;
  _emissionGroup: FormGroup;
  _couponGroup: FormGroup;
  _conventionsGroup: FormGroup;
  _optionaliteGroup: FormGroup;
  _convertibiliteGroup: FormGroup;
  _cashflowGroup: FormGroup;

  errors: any;
  cashflowGenerationErrors: any;

  // submit Bond
  updatedFlag = false;
  editedBond: Bond;

  // validations flags and props
  validationResponse: any;

  // AutoComplete Isin controls
  searchIssuerControl = new FormControl("");
  filteredIssuers: Observable<Issuer[]>;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Bond,
    private _bondService: BondService,
    private _bondOptionservice: BondOptionService,
    private _bondCOptionService: BondConvertibilityOptionService,
    private _cashflowService: CashflowService,
    private _assetClassService: AssetClassesService,
    private _bondSubClassService: BondSubClassService,
    private _issuerService: IssuerService,
    private _centralizingAgentService: CentralizingAgentService,
    private _guarantorService: GuarantorService,
    private _currencyService: CurrenciesService,
    private _sectorService: SectorsService,
    private _formService: FormsService,
    private _stockExchangeService: StockExchangeService,
    private _seniorityService: SenioritiesService,
    private _countryService: CountriesService,
    private _frequencyService: FrequencyService,
    private _amortizationModeService: AmortizationModesService,
    private _calendarService: CalendarService,
    private _dateRollingService: DateRollingService,
    private _dayCountService: DayCountService,
    private _dayTypeService: DayTypeService,
    private _optionStyleService: OptionStylesService,
    private _settelementService: SettlementsService,
    private _indexationService: IndexationsService,
    private _modeService: ModesService,
    private _fb: FormBuilder,
    private _cdr: ChangeDetectorRef
  ) {
    super();
  }

  ngOnInit() {
    this.editedBond = new Bond();
    this.fillLists();
    this.initForms();
  }

  initForms() {
    this._generalGroup = this._fb.group({
      Isin: ["", [Validators.required, ServerValidation]],
      AssetClassID: ["", [Validators.required, ServerValidation]],
      BondSubClassID: ["", [Validators.required, ServerValidation]],
      FpctActif: ["", [ServerValidation]],
      Name: ["", [Validators.required, ServerValidation]],
      IssuerID: ["", [Validators.required, ServerValidation]],
      CurrencyID: ["", [Validators.required, ServerValidation]],
      SectorID: ["", [Validators.required, ServerValidation]],
      FormID: ["", [ServerValidation]],
      Quotation: [false, [ServerValidation]],
      ExchangeID: [
        { value: "", disabled: true },
        [Validators.required, ServerValidation],
      ],
      SeniorityID: ["", [Validators.required, ServerValidation]],
      Guaranty: [false, [ServerValidation]],
      GuarantorID: [
        { value: "", disabled: true },
        [Validators.required, ServerValidation],
      ],
      Collateral: [{ value: "", disabled: true }, [ServerValidation]],
      IsCollateralized: [false, [ServerValidation]],
      CentralizingAgentID: ["", [Validators.required, ServerValidation]],
      IsDematerialized: [false, [Validators.required, ServerValidation]],
    });
    this._emissionGroup = this._fb.group({
      IssueDate: ["", [Validators.required, ServerValidation]],
      MaturityDate: ["", [Validators.required, ServerValidation]],
      IsPerpetual: [false, [ServerValidation]],
      FaceValue: [100000, [Validators.required, ServerValidation]],
      IssuedAmmount: [0, [Validators.required, ServerValidation]],
      IssuedQuantity: [0, [Validators.required, ServerValidation]],
      IssuePrice: [0, [Validators.required, ServerValidation]],
      CountryID: ["", [Validators.required, ServerValidation]],
    });
    this._couponGroup = this._fb.group({
      CouponFrequencyID: ["", [Validators.required, ServerValidation]],
      CouponRate: [0, [Validators.required, ServerValidation]],
      IsFloating: [false, [ServerValidation]],
      IndexationRateID: ["", [ServerValidation]],
      SpreadAtIssueDate: [0, [Validators.required, ServerValidation]],
      InterestAdjustment: [false, [ServerValidation]],
      ReferenceDate: [
        BondDtoDefaultValues.get("ReferenceDate"),
        [Validators.required, ServerValidation],
      ],
      IrregularCoupon: [
        BondDtoDefaultValues.get("IrregularCoupon"),
        [Validators.required, ServerValidation],
      ],
      InterestStartDate: ["", [ServerValidation]],
      CouponMethod: [
        BondDtoDefaultValues.get("CouponMethod"),
        [Validators.required, ServerValidation],
      ],
      AmortizationModeID: ["", [Validators.required, ServerValidation]],
      AmortizationFrequencyID: ["", [Validators.required, ServerValidation]],
      FirstRedemptionDate: ["", [ServerValidation]],
    });
    this._conventionsGroup = this._fb.group({
      CalendarID: ["", [Validators.required, ServerValidation]],
      MaturityDateRollingID: ["", [Validators.required, ServerValidation]],
      DayCountID: ["", [Validators.required, ServerValidation]],
      DateRollingID: ["", [Validators.required, ServerValidation]],
      AccruedDayCountID: ["", [Validators.required, ServerValidation]],
      CouponRounding: [9, [Validators.required, ServerValidation]],
      AccruedRounding: [9, [Validators.required, ServerValidation]],
      AmortizationRounding: [9, [Validators.required, ServerValidation]],
      PriceRounding: [9, [Validators.required, ServerValidation]],
      HasExDividend: [false, [ServerValidation]],
      NumberExDvdDays: [0, [Validators.required, ServerValidation]],
      TypeOfExDvdDaysID: ["", [ServerValidation]],
      PaymentLag: [0, [Validators.required, ServerValidation]],
      TypeOfPaymentLagDaysID: ["", [ServerValidation]],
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

    this._editForm = this._fb.group({
      general: this._generalGroup,
      emission: this._emissionGroup,
      coupon: this._couponGroup,
      conventions: this._conventionsGroup,
      optionalite: this._optionaliteGroup,
      convertibilite: this._convertibiliteGroup,
      DynamicCashflows: this._fb.array([]),
    });

    //general step event handlers
    this._editForm.get("general.BondSubClassID").valueChanges.subscribe((v) => {
      if (this.bondSubClasses.find((x) => x.ID === v).ShortName === "FPCT") {
        this._editForm.get("general.FpctActif").enable();
      } else {
        this._editForm.get("general.FpctActif").disable();
      }
    });

    this._editForm.get("general.Quotation").valueChanges.subscribe((v) => {
      if (v) {
        this._editForm.get("general.ExchangeID").enable();
      } else {
        this._editForm.get("general.ExchangeID").disable();
      }
    });
    this._editForm.get("general.Guaranty").valueChanges.subscribe((v) => {
      if (v) {
        this._editForm.get("general.GuarantorID").enable();
      } else {
        this._editForm.get("general.GuarantorID").disable();
      }
    });
    this._editForm
      .get("general.IsCollateralized")
      .valueChanges.subscribe((v) => {
        if (v) {
          this._editForm.get("general.Collateral").enable();
        } else {
          this._editForm.get("general.Collateral").disable();
        }
      });

    this._editForm
      .get("coupon.AmortizationModeID")
      .valueChanges.subscribe((v) => {
        if (
          this.amortizationModes.find((x) => x.ID === v).ShortName === "INFINE"
        ) {
          this._editForm
            .get("coupon.AmortizationFrequencyID")
            .patchValue(
              this.frequencies.find((x) => x.ShortName === "INFINE")?.ID
            );
          this._editForm.get("coupon.AmortizationFrequencyID").disable();
          this._editForm.get("coupon.FirstRedemptionDate").disable();
        } else {
          this._editForm.get("coupon.AmortizationFrequencyID").enable();
          this._editForm.get("coupon.FirstRedemptionDate").enable();
        }
      });
    this._editForm.get("coupon.IsFloating").valueChanges.subscribe((v) => {
      if (v) {
        this._editForm.get("coupon.IndexationRateID").enable();
        this._editForm.get("coupon.SpreadAtIssueDate").enable();
        this._editForm.get("coupon.CouponRate").disable();
      } else {
        this._editForm.get("coupon.IndexationRateID").disable();
        this._editForm.get("coupon.SpreadAtIssueDate").disable();
        this._editForm.get("coupon.CouponRate").enable();
      }
    });

    this._editForm.get("conventions.HasExDividend").valueChanges.subscribe((v) => {
      if (v) {
        this._editForm.get("conventions.NumberExDvdDays").enable();
        this._editForm.get("conventions.TypeOfExDvdDaysID").enable();
      } else {
        this._editForm.get("conventions.NumberExDvdDays").disable();
        this._editForm.get("conventions.TypeOfExDvdDaysID").disable();
      }
    });
    this._editForm
      .get("coupon.InterestAdjustment")
      .valueChanges.subscribe((v) => {
        if (v) {
          this._editForm.get("coupon.InterestStartDate").enable();
        } else {
          this._editForm.get("coupon.InterestStartDate").disable();
        }
      });
    this.patchForm();
  }

  patchForm() {
    this._bondService
      .GetById(this.data.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((bond) => {
        this.editedBond = bond;
        this.searchIssuerControl.patchValue(bond.Issuer);
        this._generalGroup.patchValue({
          Isin: bond.Isin,
          AssetClassID: bond.AssetClassID,
          BondSubClassID: bond.BondSubClassID,
          FpctActif: bond.FpctActif,
          Name: bond.Name,
          IssuerID: bond.IssuerID, // unused but needed for step validation
          CurrencyID: bond.CurrencyID,
          SectorID: bond.SectorID,
          FormID: bond.FormID,
          Quotation: bond.Quotation,
          ExchangeID: bond.ExchangeID,
          SeniorityID: bond.SeniorityID,
          Guaranty: bond.Guaranty,
          GuarantorID: bond.GuarantorID,
          Collateral: bond.Collateral,
          CentralizingAgentID: bond.CentralizingAgentID,
          IsDematerialized: bond.IsDematerialized,
        });

        this._emissionGroup.patchValue({
          IssueDate: bond.IssueDate,
          MaturityDate: bond.MaturityDate,
          IsPerpetual: bond.IsPerpetual,
          FaceValue: bond.FaceValue,
          IssuedAmmount: bond.IssuedAmmount,
          IssuedQuantity: bond.IssuedQuantity,
          SpreadAtIssueDate: bond.SpreadAtIssueDate,
          IssuePrice: bond.IssuePrice,
          CountryID: bond.CountryID,
        });

        this._couponGroup.patchValue({
          CouponFrequencyID: bond.CouponFrequencyID,
          CouponRate: bond.CouponRate,
          IsFloating: bond.IsFloating,
          InterestAdjustment: bond.InterestAdjustment,
          ReferenceDate: bond.ReferenceDate,
          IrregularCoupon: bond.IrregularCoupon,
          InterestStartDate: bond.InterestStartDate,
          CouponMethod: bond.CouponMethod,
          AmortizationModeID: bond.AmortizationModeID,
          AmortizationFrequencyID: bond.AmortizationFrequencyID,
          FirstRedemptionDate: bond.FirstRedemptionDate,
        });

        this._conventionsGroup.patchValue({
          CalendarID: bond.CalendarID,
          MaturityDateRollingID: bond.MaturityDateRollingID,
          DayCountID: bond.DayCountID,
          DateRollingID: bond.DateRollingID,
          AccruedDayCountID: bond.AccruedDayCountID,
          CouponRounding: bond.CouponRounding,
          AccruedRounding: bond.AccruedRounding,
          AmortizationRounding: bond.AmortizationRounding,
          PriceRounding: bond.PriceRounding,
          HasExDividend: bond.HasExDividend,
          NumberExDvdDays: bond.NumberExDvdDays,
          TypeOfExDvdDaysID: bond.TypeOfExDvdDaysID,
          PaymentLag: bond.PaymentLag,
          TypeOfPaymentLagDaysID: bond.TypeOfPaymentLagDaysID,
        });

        this._optionaliteGroup.patchValue({
          IsCallable: bond.IsCallable,
          IsPuttable: bond.IsPuttable,
        });

        this._convertibiliteGroup.patchValue({
          IsConvertible: bond.IsConvertible,
        });

        // add optionalite
        this._bondService
          .getBondOptions(bond.ID)
          .pipe(takeUntil(this._destroyed$))
          .subscribe((res) => {
            res.forEach((x) => {
              this.addBondOption(x);
            });
          });

        // add optionalite
        this._bondService
          .getBondConvertibilityOptions(bond.ID)
          .pipe(takeUntil(this._destroyed$))
          .subscribe((res) => {
            res.forEach((x) => {
              this.addBondConvertibilityOption(x);
            });
          });

        // add optionalite
        this._bondService
          .getBondCashFlows(bond.ID)
          .pipe(takeUntil(this._destroyed$))
          .subscribe((res) => {
            res.forEach((x) => {
              this.addCashflow(x);
            });
          });
      });
  }

  fillLists() {
    this._assetClassService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.assetClasses = res;
      });
    this._bondSubClassService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.bondSubClasses = res;
      });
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
      });
    this._centralizingAgentService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.centralizingAgents = res;
      });
    this._currencyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.currencies = res;
      });
    this._sectorService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.sectors = res;
      });
    this._formService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.forms = res;
      });
    this._stockExchangeService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.stockExchanges = res;
      });
    this._seniorityService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.seniorities = res;
      });
    this._countryService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.countries = res;
      });
    this._frequencyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.frequencies = res;
      });
    this._amortizationModeService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.amortizationModes = res;
      });
    this._calendarService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.calendars = res;
      });
    this._dateRollingService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.dateRollings = res;
      });
    this._dayCountService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.dayCounts = res;
      });
    this._dayTypeService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.dayTypes = res;
      });
    this._optionStyleService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.optionStyles = res;
      });
    this._settelementService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.settelements = res;
      });
    this._indexationService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.indexations = res;
      });
    this._modeService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.modes = res;
      });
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
    return this._editForm.controls.DynamicCashflows as FormArray;
  }

  addBondOption(V?: BondEuropeanOption) {
    this.DynamicBondOptions.push(
      this._fb.group({
        ID: V ? V.ID : null,
        general: this._fb.group({
          OptionType: [
            V ? V.OptionType : "",
            [Validators.required, ServerValidation],
          ],
          StartDate: [
            V ? V.StartDate : "",
            [Validators.required, ServerValidation],
          ],
          EndDate: [
            V ? V.EndDate : "",
            [Validators.required, ServerValidation],
          ],
          Strike: [V ? V.Strike : "", [Validators.required, ServerValidation]],
          OptionStyleID: [
            V ? V.OptionStyleID : "",
            [Validators.required, ServerValidation],
          ],
        }),
        conventions: this._fb.group({
          OptionFrequencyID: [
            V ? V.OptionFrequencyID : "",
            [Validators.required, ServerValidation],
          ],
          DateRollingID: [
            V ? V.DateRollingID : "",
            [Validators.required, ServerValidation],
          ],
          NotificationPeriod: [
            V ? V.NotificationPeriod : "",
            [Validators.required, ServerValidation],
          ],
          DayTypeID: [V ? V.DayTypeID : "", [ServerValidation]],
        }),
      })
    );
  }

  deleteBondOption(i: number) {
    if (this.DynamicBondOptions.value[i].ID != null) {
      this._bondOptionservice
        .Delete(this.DynamicBondOptions.value[i].ID)
        .pipe(takeUntil(this._destroyed$))
        .subscribe((res) => {});
    }
    this.DynamicBondOptions.removeAt(i);
  }

  addBondConvertibilityOption(V?: BondConvertibilityOptions) {
    this.DynamicBondConvertibilityOptions.push(
      this._fb.group({
        ID: V ? V.ID : null,
        general: this._fb.group({
          StartDate: [
            V ? V.StartDate : "",
            [Validators.required, ServerValidation],
          ],
          EndDate: [
            V ? V.EndDate : "",
            [Validators.required, ServerValidation],
          ],
          ConvertedSecurityAssetClassID: [
            V ? V.ConvertedSecurityAssetClassID : "",
            [Validators.required, ServerValidation],
          ],
          ConvertedSecurityIsin: [
            V ? V.ConvertedSecurityIsin : "",
            [Validators.required, ServerValidation],
          ],
          ConversionRatio: [
            V ? V.ConversionRatio : "",
            [Validators.required, ServerValidation],
          ],
          AccruedOnConversion: [
            V ? V.AccruedOnConversion : false,
            [Validators.required, ServerValidation],
          ],
        }),
        option: this._fb.group({
          ConversionTypeID: [
            V ? V.ConversionTypeID : "",
            [Validators.required, ServerValidation],
          ],
          ConversionFrequencyID: [
            V ? V.ConversionFrequencyID : "",
            [Validators.required, ServerValidation],
          ],
          SettlementID: [
            V ? V.SettlementID : "",
            [Validators.required, ServerValidation],
          ],
          DateRollingID: [
            V ? V.DateRollingID : "",
            [Validators.required, ServerValidation],
          ],
          NotificationPeriod: [
            V ? V.NotificationPeriod : 0,
            [Validators.required, ServerValidation],
          ],
          DayTypeID: [V ? V.DayTypeID : "", [ServerValidation]],
        }),
      })
    );
  }

  deleteBondConvertibilityOption(i: number) {
    if (this.DynamicBondConvertibilityOptions.value[i].ID != null) {
      this._bondCOptionService
        .Delete(this.DynamicBondConvertibilityOptions.value[i].ID)
        .pipe(takeUntil(this._destroyed$))
        .subscribe((res) => {});
    }
    this.DynamicBondConvertibilityOptions.removeAt(i);
  }

  addCashflow(V?: BondCashFlows) {
    this.DynamicCashflows.push(
      this._fb.group({
        ID: V ? V.ID : null,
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
          IndexationRateID: [V ? V.IndexationRateID : "", [ServerValidation]],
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
            cf.ID = null; // forcing it to be saved not updated
            this.addCashflow(cf);
          });
        },
        (err) => {
          this.cashflowGenerationErrors = err;
        }
      );
  }

  deleteCashflow(i: number) {
    if (this.DynamicCashflows.value[i].ID != null) {
      this._cashflowService
        .Delete(this.DynamicCashflows.value[i].ID)
        .pipe(takeUntil(this._destroyed$))
        .subscribe((res) => {});
    }
    this.DynamicCashflows.removeAt(i);
  }

  getValueFromCashflowForm() {
    const vs = this.DynamicCashflows.value.map((element) => {
      return flattenObject(element);
    });
  }

  submit() {
    this._bondService
      .Edit(this.data.ID, this.getValueFromForm())
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          const obs: Observable<any>[] = [];
          this.DynamicBondOptions.value.map((x) => {
            if (x.ID != null) {
              obs.push(
                this._bondOptionservice.Edit(
                  x.ID,
                  this.getBondOptionsFromForm(this.data.ID, x)
                )
              );
            } else {
              obs.push(
                this._bondOptionservice.Add(
                  this.getBondOptionsFromForm(this.data.ID, x)
                )
              );
            }
          });

          this.DynamicBondConvertibilityOptions.value.map((x) => {
            if (x.ID != null) {
              obs.push(
                this._bondCOptionService.Edit(
                  x.ID,
                  this.getBondConvertibilityFromForm(this.data.ID, x)
                )
              );
            } else {
              obs.push(
                this._bondCOptionService.Add(
                  this.getBondConvertibilityFromForm(this.data.ID, x)
                )
              );
            }
          });
          this.DynamicCashflows.value.map((x) => {
            if (x.ID != null) {
              obs.push(
                this._cashflowService.Edit(
                  x.ID,
                  this.getBondCashflowsFromForm(this.data.ID, x)
                )
              );
            } else {
              obs.push(
                this._cashflowService.Add(
                  this.getBondCashflowsFromForm(this.data.ID, x)
                )
              );
            }
          });

          forkJoin(obs)
            .pipe(takeUntil(this._destroyed$))
            .subscribe(
              (res) => {
                this.updatedFlag = true;
                this.errors = null;
              },
              (err) => {
                this.errors = err;
              }
            );
        },
        (err) => {
          this.errors = err;
          this.matchErrorsWithFormControls();
        }
      );
  }

  // flags to detect changes in dynamics form arrays
  bondOptionsValidationchangedFlag = false;
  bondConvertibilityOptionsValidationchangedFlag = false;
  bondCashflowsValidationchangedFlag = false;

  valider(validation: boolean) {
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
    this._bondService.Edit(this.editedBond.ID, bond).subscribe((res) => {
      bond.IsValid = validation;

      const obs: Observable<any>[] = [];

      if (this.bondOptionsValidationchangedFlag) {
        this.DynamicBondOptions.value.map((x) => {
          if (x.ID != null) {
            obs.push(
              this._bondOptionservice.Edit(
                x.ID,
                this.getBondOptionsFromForm(this.data.ID, x)
              )
            );
          } else {
            obs.push(
              this._bondOptionservice.Add(
                this.getBondOptionsFromForm(this.data.ID, x)
              )
            );
          }
        });
      }
      if (this.bondConvertibilityOptionsValidationchangedFlag) {
        this.DynamicBondConvertibilityOptions.value.map((x) => {
          if (x.ID != null) {
            obs.push(
              this._bondCOptionService.Edit(
                x.ID,
                this.getBondConvertibilityFromForm(this.data.ID, x)
              )
            );
          } else {
            obs.push(
              this._bondCOptionService.Add(
                this.getBondConvertibilityFromForm(this.data.ID, x)
              )
            );
          }
        });
      }
      if (this.bondCashflowsValidationchangedFlag) {
        this.DynamicCashflows.value.map((x) => {
          if (x.ID != null) {
            obs.push(
              this._cashflowService.Edit(
                x.ID,
                this.getBondCashflowsFromForm(this.data.ID, x)
              )
            );
          } else {
            obs.push(
              this._cashflowService.Add(
                this.getBondCashflowsFromForm(this.data.ID, x)
              )
            );
          }
        });
      }
      /*the Bond options, convertibility and cashflows could be all empty at some point,
      and forkjoin needs at least on obesrvable to execute, so we add this empty obervable
      to garantee that we will have at least one observable to execute .*/
      obs.push(of(1));
      forkJoin(obs)
        .pipe(takeUntil(this._destroyed$))
        .subscribe(
          (res) => {
            this._bondService.Edit(this.editedBond.ID, bond).subscribe(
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
    //  return new BondDto(flattenObject(this._editForm.value))
    const updateFormRawValue = this._editForm.getRawValue();
    return new BondDto({
      Isin: updateFormRawValue.general.Isin,
      AssetClassID: updateFormRawValue.general.AssetClassID,
      BondSubClassID: updateFormRawValue.general.BondSubClassID,
      FpctActif: updateFormRawValue.general.FpctActif,
      Name: updateFormRawValue.general.Name,
      IssuerID: updateFormRawValue.general.IssuerID,
      CurrencyID: updateFormRawValue.general.CurrencyID,
      SectorID: updateFormRawValue.general.SectorID,
      FormID: updateFormRawValue.general.FormID,
      Quotation: updateFormRawValue.general.Quotation,
      ExchangeID: updateFormRawValue.general.ExchangeID,
      SeniorityID: updateFormRawValue.general.SeniorityID,
      Guaranty: updateFormRawValue.general.Guaranty,
      GuarantorID: updateFormRawValue.general.GuarantorID,
      Collateral: updateFormRawValue.general.Collateral,
      CentralizingAgentID: updateFormRawValue.general.CentralizingAgentID,
      IsDematerialized: updateFormRawValue.general.IsDematerialized,
      IssueDate: SHORTDATE(updateFormRawValue.emission.IssueDate),
      MaturityDate: SHORTDATE(updateFormRawValue.emission.MaturityDate),
      IsPerpetual: updateFormRawValue.emission.IsPerpetual,
      FaceValue: updateFormRawValue.emission.FaceValue,
      IssuedAmmount: updateFormRawValue.emission.IssuedAmmount,
      IssuedQuantity: updateFormRawValue.emission.IssuedQuantity,
      SpreadAtIssueDate: updateFormRawValue.emission.SpreadAtIssueDate,
      IssuePrice: updateFormRawValue.emission.IssuePrice,
      CountryID: updateFormRawValue.emission.CountryID,
      CouponFrequencyID: updateFormRawValue.coupon.CouponFrequencyID,
      CouponRate: updateFormRawValue.coupon.CouponRate,
      IsFloating: updateFormRawValue.coupon.IsFloating,
      InterestAdjustment: updateFormRawValue.coupon.InterestAdjustment,
      ReferenceDate: updateFormRawValue.coupon.ReferenceDate,
      IrregularCoupon: updateFormRawValue.coupon.IrregularCoupon,
      InterestStartDate: SHORTDATE(updateFormRawValue.coupon.InterestStartDate),
      CouponMethod: updateFormRawValue.coupon.CouponMethod,
      AmortizationModeID: updateFormRawValue.coupon.AmortizationModeID,
      AmortizationFrequencyID:
        updateFormRawValue.coupon.AmortizationFrequencyID,
      FirstRedemptionDate: SHORTDATE(
        updateFormRawValue.coupon.FirstRedemptionDate
      ),
      CalendarID: updateFormRawValue.conventions.CalendarID,
      MaturityDateRollingID:
        updateFormRawValue.conventions.MaturityDateRollingID,
      DayCountID: updateFormRawValue.conventions.DayCountID,
      DateRollingID: updateFormRawValue.conventions.DateRollingID,
      AccruedDayCountID: updateFormRawValue.conventions.AccruedDayCountID,
      CouponRounding: updateFormRawValue.conventions.CouponRounding,
      AccruedRounding: updateFormRawValue.conventions.AccruedRounding,
      AmortizationRounding: updateFormRawValue.conventions.AmortizationRounding,
      PriceRounding: updateFormRawValue.conventions.PriceRounding,
      HasExDividend: updateFormRawValue.conventions.HasExDividend,
      NumberExDvdDays: updateFormRawValue.conventions.NumberExDvdDays,
      TypeOfExDvdDaysID: updateFormRawValue.conventions.TypeOfExDvdDaysID,
      PaymentLag: updateFormRawValue.conventions.PaymentLag,
      TypeOfPaymentLagDaysID:
        updateFormRawValue.conventions.TypeOfPaymentLagDaysID,
      IsCallable: this._optionaliteGroup.value.IsCallable,
      IsPuttable: this._optionaliteGroup.value.IsPuttable,
      IsConvertible: this._convertibiliteGroup.value.IsConvertible,
      IsValid: this.editedBond.IsValid,
    });
  }
  getBondOptionsFromForm(bondId: number, bond: any): BondEuropeanOptionDto {
    return new BondEuropeanOptionDto({
      BondID: bondId,
      OptionType: bond.general.OptionType,
      StartDate: SHORTDATE(bond.general.StartDate),
      EndDate: SHORTDATE(bond.general.EndDate),
      Strike: bond.general.Strike,
      OptionStyleID: bond.general.OptionStyleID,
      OptionFrequencyID: bond.conventions.OptionFrequencyID,
      DateRollingID: bond.conventions.DateRollingID,
      NotificationPeriod: bond.conventions.NotificationPeriod,
      DayTypeID: bond.conventions.DayTypeID,
    });
  }
  getBondConvertibilityFromForm(
    bondId: number,
    bond: any
  ): BondConvertibilityOptionsDto {
    return new BondConvertibilityOptionsDto({
      BondID: bondId,
      StartDate: SHORTDATE(bond.general.StartDate),
      EndDate: SHORTDATE(bond.general.EndDate),
      ConvertedSecurityAssetClassID: bond.general.ConvertedSecurityAssetClassID,
      ConvertedSecurityIsin: bond.general.ConvertedSecurityIsin,
      ConversionRatio: bond.general.ConversionRatio,
      AccruedOnConversion: bond.general.AccruedOnConversion,
      ConversionTypeID: bond.option.ConversionTypeID,
      ConversionFrequencyID: bond.option.ConversionFrequencyID,
      SettlementID: bond.option.SettlementID,
      DateRollingID: bond.option.DateRollingID,
      NotificationPeriod: bond.option.NotificationPeriod,
      DayTypeID: bond.option.DayTypeID,
    });
  }
  getBondCashflowsFromForm(bondId: number, bond: any): BondCashFlowsDto {
    return new BondCashFlowsDto({
      BondID: bondId,
      PeriodStart: SHORTDATE(bond.periode_montant.PeriodStart),
      PeriodEnd: SHORTDATE(bond.periode_montant.PeriodEnd),
      PaymentDate: SHORTDATE(bond.periode_montant.PaymentDate),
      InterestCashFlow: bond.periode_montant.InterestCashFlow,
      RedemptionCashFlow: bond.periode_montant.RedemptionCashFlow,
      ReimbursedNominal: bond.periode_montant.ReimbursedNominal,
      RemainingNominal: bond.periode_montant.RemainingNominal,
      FixStart: SHORTDATE(bond.fixing_taux.FixStart),
      FixEnd: SHORTDATE(bond.fixing_taux.FixEnd),
      IndexationRateID: bond.fixing_taux.IndexationRateID,
      ModeID: bond.fixing_taux.ModeID,
      AdditiveMargin: bond.fixing_taux.AdditiveMargin,
      MultiplicativeMargin: bond.fixing_taux.MultiplicativeMargin,
      Cap: bond.fixing_taux.Cap,
      Floor: bond.fixing_taux.Floor,
      EffectiveRate: bond.fixing_taux.EffectiveRate,
      ResetFrequencyID: bond.fixing_taux.ResetFrequencyID,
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
          "CouponMethod",
          "AmortizationModeID",
          "AmortizationFrequencyID",
          "FirstRedemptionDate",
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
          "AccruedRounding",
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
          "AccruedRounding",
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
