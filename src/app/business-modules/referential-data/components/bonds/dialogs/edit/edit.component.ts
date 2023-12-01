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
  MarketType,
  MaturityCode,
  QuantityType,
  QuotationType,
  RateType,
  RiskCategory,
  RoundingMethod,
  YieldFormula,
  DateRollingConvention,
  QuotationNature,
  RateNature,
  RiskSecteur,
  SecteurGestion,
  SecuritySector,
  ValidationStatus,
  QuotationMode,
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
import { BasicTypeGetterService } from "../../../basic/services/basic-type-getter.service";
import { BasicTypes } from "../../../basic/services/basic-factory";
import { BondSubClassService, IndexationsService } from "../../../basic/services/basic.service";
import { Tenor } from "../../../Tenors/models/tenor.model";
import { TenorService } from "../../../Tenors/services/tenor.service";
import { IndexationTenorService } from "../../../IndexationTenor/services/indexationTenor.service";
import { IndexationTenor } from "../../../IndexationTenor/models/indexationTenor.model";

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
  affichageDataForm:boolean=false;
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

  //new fields implementation
  depositaires: Mode[] = [];
  marketTypes: MarketType[] = [];
  maturityCodes: MaturityCode[] = [];
  //priceQuotationModes: PriceQuotationMode[] = [];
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

  depositairesCentral: BasicModel[] = [];
  tenors : Tenor[] = [];
  allTenors : Tenor[] = [];

  indexationsTenors : IndexationTenor[];

  _editForm: FormGroup;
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
  updatedFlag = false;
  editedBond: Bond;

  // validations flags and props
  validationResponse: any;

  isFloatingIsChecked: boolean = false;
  isDeviseChanged: boolean = false;

  // AutoComplete Isin controls
  searchIssuerControl = new FormControl("");
  filteredIssuers: Observable<Issuer[]>;

  loading = false;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Bond,
    private _bondService: BondService,
    private _bondOptionservice: BondOptionService,
    private _bondCOptionService: BondConvertibilityOptionService,
    private _cashflowService: CashflowService,
    private _issuerService: IssuerService,
    private _guarantorService: GuarantorService,
    private _basicTypeGetterService: BasicTypeGetterService,
    private _bondSubClassService : BondSubClassService,
    private _indexationsService : IndexationsService,
    private _tenorService : TenorService,
    private _indexationTenorService : IndexationTenorService,
    private _fb: FormBuilder,
    private _cdr: ChangeDetectorRef
  ) {
    super();
  }

  ngOnInit() {
    this.editedBond = new Bond();
     this.initForms();
    this.initData();
  
    //this.FillTenorList();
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
      //SectorID: ["", [Validators.required, ServerValidation]],
      FormID: ["", [ServerValidation]],
      Quotation: [false, [ServerValidation]],
      ExchangeID: [
        { value: "", disabled: true },
        [Validators.required, ServerValidation],
      ],
      SeniorityID: ["", [ServerValidation]],
      Guaranty: [false, [ServerValidation]],
      GuarantorID: [{ value: "", disabled: true }, [ServerValidation]],
      Collateral: [false, [ServerValidation]], // removed business rule to disable when IsCollateralized is checked, possible duplicate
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
      TenorID: ["", [ServerValidation]],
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
      FirstRedemptionDate: ["", [ServerValidation]],
      ResetBusLagB: [BondDtoDefaultValues.get("CouponResetBusLagB"), [ServerValidation]],
      ResetInArrearB: [BondDtoDefaultValues.get("CouponResetInArrearB"), [ServerValidation]],
      ResetDays: [{value: null, disabled: true}, [ServerValidation]],     
    });
    this._conventionsGroup = this._fb.group({
      CalendarID: ["", [ServerValidation]],
      MaturityDateRollingID: ["", [ServerValidation]],
      DayCountID: ["", [Validators.required, ServerValidation]],
      DateRollingID: ["", [Validators.required, ServerValidation]],
      AccruedDayCountID: ["", [Validators.required, ServerValidation]],
      CouponRounding: [9, [ServerValidation]],
      AmortizationRounding: [9, [Validators.required, ServerValidation]],
      PriceRounding: [9, [ServerValidation]],
      HasExDividend: [false, [ServerValidation]],
      NumberExDvdDays: [0, [ServerValidation]],
      TypeOfExDvdDaysID: ["", [ServerValidation]],
      PaymentLag: [0, [ServerValidation]],
      TypeOfPaymentLagDaysID: ["", [ServerValidation]],
    });
    this._extrasGroup = this._fb.group({
      DepositaireID: [, [ServerValidation, Validators.required]],
      IsTaxExemption: [, [ServerValidation]],
      //IsDiscounted: [, [ServerValidation]],
      FaceValueDate: [, [ServerValidation, Validators.required]],
      //SettlementDate: [, [ServerValidation]],
      DelistingDate: [, [ServerValidation]],
      CurrentFaceValue: [, [ServerValidation, Validators.required]],
      IssueYield: [, [ServerValidation]],
      CapitalizationRouding: [, [ServerValidation]],
      YieldRounding: [, [ServerValidation]],
      NominalDecimalCount: [, [ServerValidation]],
      //DecimalCount: [, [ServerValidation]],
      RedemptionPrice: [, [ServerValidation]],
      RiskPremium: [, [ServerValidation]],
      LongName: [, [ServerValidation]],
      //PairRedemption: [, [ServerValidation]],
      LastCouponDate: [, [ServerValidation]],
      DateReglement: [, [ServerValidation]],
      IsSubordonne: [, [ServerValidation, Validators.required]],
      IsDelisted: [, [ServerValidation, Validators.required]],
      IsIndex: [, [ServerValidation, Validators.required]],
      //InterestTypeID: [null, [ServerValidation, Validators.required]],
      //LegalStatusID: [null, [ServerValidation]],
      MarketTypeID: [null, [ServerValidation]],
      MaturityCodeID: [null, [ServerValidation]],
      //PriceQuotationModeID: [null, [ServerValidation, Validators.required]],
      QuotationTypeID: [null, [ServerValidation]],
      RateTypeID: [null, [ServerValidation, Validators.required]],
      //ReferenceRateTypeID: [null, [ServerValidation, Validators.required]],
      CouponRateRoundingMethodID: [null, [ServerValidation]],
      CapitalizationRoundingMethodID: [null, [ServerValidation]],
      YieldRoundingMethodID: [null, [ServerValidation]],
      PriceRoundingMethodID: [null, [ServerValidation]],
      AmortizationRoundingMethodID: [null, [ServerValidation]],
      RiskCategoryID: [null, [ServerValidation]],
      YieldFormulaID: [null, [ServerValidation]],
      QuantityTypeID: [null, [ServerValidation, Validators.required]],
      //new fields v2
      SecuritySectorID: [null, [ServerValidation]],
      RateNatureID: [null, [ServerValidation]],
      DateRollingConventionID: [null, [ServerValidation]],
      SecteurGestionID: [null, [ServerValidation]],
      QuotationNatureID: [null, [ServerValidation]],
      RiskSecteurID: [null, [ServerValidation]],
      CusipCode: [, [ServerValidation]],
      Ticker: [, [ServerValidation]],
      Tick: [, [ServerValidation]],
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

    this._editForm = this._fb.group({
      general: this._generalGroup,
      emission: this._emissionGroup,
      coupon: this._couponGroup,
      conventions: this._conventionsGroup,
      extras: this._extrasGroup,
      optionalite: this._optionaliteGroup,
      convertibilite: this._convertibiliteGroup,
      DynamicCashflows: this._fb.array([]),
    });

  }

  validationRules(){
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
    //Check description in form init to why we commented this rule.
    /*   this._editForm
      .get("general.IsCollateralized")
      .valueChanges.subscribe((v) => {
        if (v) {
          this._editForm.get("general.Collateral").enable();
        } else {
          this._editForm.get("general.Collateral").disable();
        }
      }); */

    this._editForm
      .get("coupon.AmortizationModeID")
      .valueChanges.subscribe((v) => {
        if (
          this.amortizationModes.find((x) => x.ID === v)?.ShortName === "INFINE"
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
        this._editForm.get("coupon.IndexationRateId").enable();
        this._editForm.get("coupon.SpreadAtIssueDate").enable();
        this._editForm.get("coupon.CouponRate").disable();
      } else {
        this._editForm.get("coupon.IndexationRateId").disable();
        this._editForm.get("coupon.SpreadAtIssueDate").disable();
        this._editForm.get("coupon.CouponRate").enable();
      }
    });

    this._editForm
      .get("conventions.HasExDividend")
      .valueChanges.subscribe((v) => {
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
  }

  patchForm() {
    this._bondService
      .GetById(this.data.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((bond) => {
        this.editedBond = bond;
        this.affichageDataForm=true;
        //this.searchIssuerControl.patchValue(bond.Issuer);
        this.searchIssuerControl.patchValue(
          this.issuers.find(
            (x) => x.ID == bond.IssuerID
          )
        );
    
        this._generalGroup.patchValue({
          Isin: bond.Isin,
          AssetClassID: bond.AssetClassID,
          BondSubClassID: bond.BondSubClassID,
          FpctActif: bond.FpctActif,
          Name: bond.Name,
          IssuerID: bond.IssuerID, // unused but needed for step validation
          CurrencyID: bond.CurrencyID,
          //SectorID: bond.SectorID,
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
          IndexationRateId: bond.IndexationRateID,
          TenorID: bond.TenorID,
          IrregularCoupon: bond.IrregularCoupon,
          InterestStartDate: bond.InterestStartDate,
          CouponMethod: bond.CouponMethod,
          AmortizationModeID: bond.AmortizationModeID,
          AmortizationFrequencyID: bond.AmortizationFrequencyID,
          FirstRedemptionDate: bond.FirstRedemptionDate,
          ResetBusLagB:bond.CouponResetBusLagB,
          ResetInArrearB:bond.CouponResetInArrearB ,
          ResetDays: CouponResetDaysEnum[bond.CouponResetDays],
        });
        this.FillTenorList();
        this.isFloatingIsChecked=bond.IsFloating;
        this._conventionsGroup.patchValue({
          CalendarID: bond.CalendarID,
          MaturityDateRollingID: bond.MaturityDateRollingID,
          DayCountID: bond.DayCountID,
          DateRollingID: bond.DateRollingID,
          AccruedDayCountID: bond.AccruedDayCountID,
          CouponRounding: bond.CouponRounding,
          AmortizationRounding: bond.AmortizationRounding,
          PriceRounding: bond.PriceRounding,
          HasExDividend: bond.HasExDividend,
          NumberExDvdDays: bond.NumberExDvdDays,
          TypeOfExDvdDaysID: bond.TypeOfExDvdDaysID,
          PaymentLag: bond.PaymentLag,
          TypeOfPaymentLagDaysID: bond.TypeOfPaymentLagDaysID,
        });

        this._extrasGroup.patchValue({
          DepositaireID: bond.DepositaireID,
          IsTaxExemption: bond.IsTaxExemption,
          //IsDiscounted: bond.IsDiscounted,
          FaceValueDate: bond.FaceValueDate,
          //SettlementDate: bond.SettlementDate,
          DelistingDate: bond.DelistingDate,
          CurrentFaceValue: bond.CurrentFaceValue,
          IssueYield: bond.IssueYield,
          CapitalizationRouding: bond.CapitalizationRouding,
          YieldRounding: bond.YieldRounding,
          NominalDecimalCount: bond.NominalDecimalCount,
          //DecimalCount: bond.DecimalCount,
          RedemptionPrice: bond.RedemptionPrice,
          RiskPremium: bond.RiskPremium,
          LongName: bond.LongName,
          //PairRedemption: bond.PairRedemption,
          LastCouponDate: bond.LastCouponDate,
          DateReglement: bond.DateReglement,
          IsSubordonne: bond.IsSubordonne,
          IsDelisted: bond.IsDelisted,
          IsIndex: bond.IsIndex,
          //InterestTypeID: bond.InterestTypeID,
          //LegalStatusID: bond.LegalStatusID,
          MarketTypeID: bond.MarketTypeID,
          MaturityCodeID: bond.MaturityCodeID,
          //PriceQuotationModeID: bond.PriceQuotationModeID,
          ValidationStatusID: bond.ValidationStatusID,
          QuotationTypeID: bond.QuotationTypeID,
          RateTypeID: bond.RateTypeID,
          //ReferenceRateTypeID: bond.ReferenceRateTypeID,
          CouponRateRoundingMethodID: bond.CouponRateRoundingMethodID,
          CapitalizationRoundingMethodID: bond.CapitalizationRoundingMethodID,
          YieldRoundingMethodID: bond.YieldRoundingMethodID,
          PriceRoundingMethodID: bond.PriceRoundingMethodID,
          AmortizationRoundingMethodID: bond.AmortizationRoundingMethodID,
          RiskCategoryID: bond.RiskCategoryID,
          YieldFormulaID: bond.YieldFormulaID,
          QuantityTypeID: bond.QuantityTypeID,
          ///new fields v2
          SecuritySectorID: bond.SecuritySectorID,
          RateNatureID: bond.RateNatureID,
          DateRollingConventionID: bond.DateRollingConventionID,
          SecteurGestionID: bond.SecteurGestionID,
          QuotationNatureID: bond.QuotationNatureID,
          RiskSecteurID: bond.RiskSecteurID,
          CusipCode: bond.CusipCode,
          Ticker: bond.Ticker,
          Tick: bond.Tick,
          CouponPaymentBusB: bond.CouponPaymentBusB,
          CouponPrepaidB: bond.CouponPrepaidB,
          StartDate: bond.StartDate,
          SettleDays: bond.SettleDays,
          Underlying: bond.Underlying,
          PrivatePlacement: bond.PrivatePlacement,
          ExDividendBusB: bond.ExDividendBusB,
          DepositaireCentralID: bond.DepositaireCentralID
        });

        this._optionaliteGroup.patchValue({
          IsCallable: bond.IsCallable,
          IsPuttable: bond.IsPuttable,
        });

        this._convertibiliteGroup.patchValue({
          IsConvertible: bond.IsConvertible,
        });

        //console.log(this._generalGroup);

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

  getIssuersValue(){
    this._issuerService
    .GetAll()
    .pipe(takeUntil(this._destroyed$))
    .subscribe((res) => {
      this.issuers = res;
    })
    
  }

  onIndexationRateChange() {
    this.FillTenorList();
  }

  FillTenorList()
  {
    let tenorSelection: Tenor[] = [];
    let item: number[] = [];
    this.tenors = [];
    if(this.indexationsTenors){
      this.indexationsTenors.filter(x => x.IndexationID == this._couponGroup.controls["IndexationRateId"].value).map(({ TenorID }) => item.push(TenorID));
    }
    if (item.length > 0) {
      this.allTenors.map((tenor) => {
        if (item.includes(tenor.ID)) {
          this.tenors.push(tenor);
        }
      });

      if (this.tenors.length > 0)
        this._editForm.get("coupon.TenorID").enable();
      else {
        this.tenors = [];
        this._editForm.get("coupon.TenorID").disable();
        this._couponGroup.patchValue({
          TenorID: null
        });
      }
    }
    else {
      this.tenors = [];
      this._editForm.get("coupon.TenorID").disable();
      this._couponGroup.patchValue({
        TenorID: null
      });
    }
  }
 
  initData() {
    const listDataSansErreurs: Observable<Issuer[]|Guarantor[]|Tenor[]|IndexationTenor[]|BondSubClass[]|BasicModel[]|IndexationTenor[]|Tenor[]|Indexation[] >[] = [
      this._issuerService.GetAll().pipe(takeUntil(this._destroyed$)),
      this._guarantorService.GetAll().pipe(takeUntil(this._destroyed$)),
      this._basicTypeGetterService.getAll(BasicTypes.AssetClasses),
      this._bondSubClassService.getAll(),
      this._basicTypeGetterService.getAll(BasicTypes.Currencies),
      this._basicTypeGetterService.getAll(BasicTypes.Sectors),
      this._basicTypeGetterService.getAll(BasicTypes.Forms),
      this._basicTypeGetterService.getAll(BasicTypes.StockExchange),
      this._basicTypeGetterService.getAll(BasicTypes.Seniorities),
      this._basicTypeGetterService.getAll(BasicTypes.Countries),
      this._basicTypeGetterService.getAll(BasicTypes.Frequency),
      this._basicTypeGetterService.getAll(BasicTypes.AmortizationModes),
      this._basicTypeGetterService.getAll(BasicTypes.Calendar),
      this._basicTypeGetterService.getAll(BasicTypes.DateRolling),
      this._basicTypeGetterService.getAll(BasicTypes.DayCount),
      this._basicTypeGetterService.getAll(BasicTypes.DayType),
      this._basicTypeGetterService.getAll(BasicTypes.OptionStyles),
      this._basicTypeGetterService.getAll(BasicTypes.Settlements),
      this._indexationsService.getAll(),
      this._tenorService.GetAll(),
      this._basicTypeGetterService.getAll(BasicTypes.Modes),
      this._basicTypeGetterService.getAll(BasicTypes.Depositaire),
      this._basicTypeGetterService.getAll(BasicTypes.DepositaireCentral),
      this._basicTypeGetterService.getAll(BasicTypes.MarketType),
      this._basicTypeGetterService.getAll(BasicTypes.MaturityCode),
      this._basicTypeGetterService.getAll(BasicTypes.QuantityType),
      this._basicTypeGetterService.getAll(BasicTypes.RateType),
      this._basicTypeGetterService.getAll(BasicTypes.RoundingMethod),
      this._basicTypeGetterService.getAll(BasicTypes.RiskCategory),
      this._basicTypeGetterService.getAll(BasicTypes.YieldFormula),
      this._basicTypeGetterService.getAll(BasicTypes.QuantityType),
      this._basicTypeGetterService.getAll(BasicTypes.SecuritySector),
      this._basicTypeGetterService.getAll(BasicTypes.RateNature),
      this._basicTypeGetterService.getAll(BasicTypes.DateRollingConvention),
      this._basicTypeGetterService.getAll(BasicTypes.SecteurGestion),
      this._basicTypeGetterService.getAll(BasicTypes.QuotationNature),
      this._basicTypeGetterService.getAll(BasicTypes.RiskSecteur),
      this._basicTypeGetterService.getAll(BasicTypes.ValidationStatus),
      this._basicTypeGetterService.getAll(BasicTypes.QuotationModes)
      ];

    
        forkJoin(listDataSansErreurs).pipe(takeUntil(this._destroyed$)).subscribe(
          (resTab)=>{
            this.fillListsSansErreurs(resTab);
            this._indexationTenorService
            .GetAll()
            .pipe(takeUntil(this._destroyed$))
            .subscribe(
              (res) => {this.indexationsTenors = res;
                this.patchForm();},
              (err) =>{ this.patchForm();}
           );
          });




   /* this._issuerService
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
      });
    this._guarantorService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.guarantors = res;
      });

    this._basicTypeGetterService
      .getAll(BasicTypes.AssetClasses)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.assetClasses = res));
    this._bondSubClassService.getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.bondSubClasses = (res as BondSubClass[]).filter(x => x.Category == 'Bond')));
    this._basicTypeGetterService
      .getAll(BasicTypes.Currencies)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.currencies = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.Sectors)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.sectors = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.Forms)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.forms = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.StockExchange)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.stockExchanges = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.Seniorities)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.seniorities = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.Countries)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.countries = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.Frequency)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.frequencies = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.AmortizationModes)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.amortizationModes = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.Calendar)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.calendars = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.DateRolling)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.dateRollings = res));
    this._basicTypeGetterService
      .getAll(BasicTypes.DayCount)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.dayCounts = res));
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
    this._tenorService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.allTenors = res));
    this._indexationTenorService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {this.indexationsTenors = res},
     (err) =>{});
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
      });
    this._basicTypeGetterService
      .getAll(BasicTypes.QuotationModes)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.quotationModes = res));*/
  }
  private fillListsSansErreurs(resTab: (IndexationTenor[] | Issuer[] | Guarantor[] | Tenor[] | BondSubClass[] | BasicModel[] | Indexation[])[]) {
    var res;
    res = resTab[0];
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

    res = resTab[1];
    this.guarantors = res;
    res = resTab[2];
    this.assetClasses = res;
    res = resTab[3];
    this.bondSubClasses = (res as BondSubClass[]).filter(x => x.Category == 'Bond');
    res = resTab[4];
    this.currencies = res;
    res = resTab[5];
    this.sectors = res;
    res = resTab[6];
    this.forms = res;
    res = resTab[7];
    this.stockExchanges = res;
    res = resTab[8];
    this.seniorities = res;
    res = resTab[9];
    this.countries = res;
    res = resTab[10];
    this.frequencies = res;
    res = resTab[11];
    this.amortizationModes = res;
    res = resTab[12];
    this.calendars = res;
    res = resTab[13];
    this.dateRollings = res;
    res = resTab[14];
    this.dayCounts = res;
    res = resTab[15];
    this.dayTypes = res;
    res = resTab[16];
    this.optionStyles = res;
    res = resTab[17];
    this.settelements = res;
    res = resTab[18];
    this.indexations = res as Indexation[];
    res = resTab[19];
    this.allTenors = res;
    res = resTab[20];
    this.modes = res;
    res = resTab[21];
    this.depositaires = res;
    res = resTab[22];
    this.depositairesCentral = res;
    res = resTab[23];
    this.marketTypes = res;
    res = resTab[24];
    this.maturityCodes = res;
    res = resTab[25];
    this.quotationTypes = res;
    res = resTab[26];
    this.rateTypes = res;
    res = resTab[27];
    this.roundingMethods = res;
    res = resTab[28];
    this.riskCategories = res;
    res = resTab[29];
    this.yieldFormulas = res;
    res = resTab[30];
    this.quantityTypes = res;
    res = resTab[31];
    this.securitySectors = res;
    res = resTab[32];
    this.rateNatures = res;
    res = resTab[33];
    this.dateRollingConventions = res;
    res = resTab[34];
    this.secteurGestions = res;
    res = resTab[35];
    this.quotationNatures = res;
    res = resTab[36];
    this.riskSecteurs = res;
    res = resTab[37];
    this.validationStatuses = res;

    res = resTab[38];
    this.quotationModes = res;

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
    this.loading = true;
    this.updatedFlag = false;
    this.errors = null;
    const valueFromForm = this.getValueFromForm();
    if(!valueFromForm.IsFloating){
      valueFromForm.CouponResetBusLagB=null;
      valueFromForm.CouponResetInArrearB=null;
      valueFromForm.CouponResetDays=null;
    }
    this._bondService
      .Edit(this.data.ID, valueFromForm)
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
          if (obs.length == 0) {
            this.loading = false;
            this.updatedFlag = true;
          }
          forkJoin(obs)
            .pipe(takeUntil(this._destroyed$))
            .subscribe(
              (res) => {
                this.dialogRef.close({
                  status: DialogResponseStatus.Success,
                } as DialogResponse);
                this.updatedFlag = true;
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
          this.loading = false;
          this.errors = err.message;
          this.matchErrorsWithFormControls();
        }
      );
  }

  // flags to detect changes in dynamics form arrays
  bondOptionsValidationchangedFlag = false;
  bondConvertibilityOptionsValidationchangedFlag = false;
  bondCashflowsValidationchangedFlag = false;

  valider(validation: boolean) {
    this.loading = true;
    this.updatedFlag = false;
    this.errors = null;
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
    if(!bond.IsFloating){
      bond.CouponResetBusLagB=null;
      bond.CouponResetInArrearB=null;
      bond.CouponResetDays=null;
    }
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

      if (obs.length == 0) {
        this.loading = false;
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
          },
          () => {
            // complete callback in both cases (success / error) to invalidate the options flags
            this.bondOptionsValidationchangedFlag = false;
            this.bondConvertibilityOptionsValidationchangedFlag = false;
            this.bondCashflowsValidationchangedFlag = false;
            this.loading = false;
          }
        );
    },
    (err) => {
      this.errors = err.message;
      this.loading = false;
    }
    );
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
      //SectorID: updateFormRawValue.general.SectorID,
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
      IndexationRateId: updateFormRawValue.coupon.IndexationRateId,
      TenorID: updateFormRawValue.coupon.TenorID,
      IrregularCoupon: updateFormRawValue.coupon.IrregularCoupon,
      InterestStartDate: SHORTDATE(updateFormRawValue.coupon.InterestStartDate),
      CouponMethod: updateFormRawValue.coupon.CouponMethod,
      AmortizationModeID: updateFormRawValue.coupon.AmortizationModeID,
      AmortizationFrequencyID:
        updateFormRawValue.coupon.AmortizationFrequencyID,
      FirstRedemptionDate: SHORTDATE(
        updateFormRawValue.coupon.FirstRedemptionDate
      ),
      CouponResetBusLagB:updateFormRawValue.coupon.ResetBusLagB,
      CouponResetInArrearB:updateFormRawValue.coupon.ResetInArrearB,
      CouponResetDays:updateFormRawValue.coupon.ResetDays,
      CalendarID: updateFormRawValue.conventions.CalendarID,
      MaturityDateRollingID:
        updateFormRawValue.conventions.MaturityDateRollingID,
      DayCountID: updateFormRawValue.conventions.DayCountID,
      DateRollingID: updateFormRawValue.conventions.DateRollingID,
      AccruedDayCountID: updateFormRawValue.conventions.AccruedDayCountID,
      CouponRounding: updateFormRawValue.conventions.CouponRounding,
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

      //new fields
      DepositaireID: this._extrasGroup.value.DepositaireID,
      IsTaxExemption: this._extrasGroup.value.IsTaxExemption,
      //IsDiscounted: this._extrasGroup.value.IsDiscounted,
      FaceValueDate: SHORTDATE(this._extrasGroup.value.FaceValueDate),
      //SettlementDate: SHORTDATE(this._extrasGroup.value.SettlementDate),
      DelistingDate: SHORTDATE(this._extrasGroup.value.DelistingDate),
      CurrentFaceValue: this._extrasGroup.value.CurrentFaceValue,
      IssueYield: this._extrasGroup.value.IssueYield,
      CapitalizationRouding: this._extrasGroup.value.CapitalizationRouding,
      YieldRounding: this._extrasGroup.value.YieldRounding,
      NominalDecimalCount: this._extrasGroup.value.NominalDecimalCount,
      //DecimalCount: this._extrasGroup.value.DecimalCount,
      RedemptionPrice: this._extrasGroup.value.RedemptionPrice,
      RiskPremium: this._extrasGroup.value.RiskPremium,
      LongName: this._extrasGroup.value.LongName,
      //PairRedemption: this._extrasGroup.value.PairRedemption,
      LastCouponDate: SHORTDATE(this._extrasGroup.value.LastCouponDate),
      DateReglement: SHORTDATE(this._extrasGroup.value.DateReglement),
      IsSubordonne: this._extrasGroup.value.IsSubordonne,
      IsDelisted: this._extrasGroup.value.IsDelisted,
      IsIndex: this._extrasGroup.value.IsIndex,
      //InterestTypeID: this._extrasGroup.value.InterestTypeID,
      //LegalStatusID: this._extrasGroup.value.LegalStatusID,
      MarketTypeID: this._extrasGroup.value.MarketTypeID,
      MaturityCodeID: this._extrasGroup.value.MaturityCodeID,
      //PriceQuotationModeID: this._extrasGroup.value.PriceQuotationModeID,
      ValidationStatusID: this._extrasGroup.value.ValidationStatusID,
      QuotationTypeID: this._extrasGroup.value.QuotationTypeID,
      RateTypeID: this._extrasGroup.value.RateTypeID,
      //ReferenceRateTypeID: this._extrasGroup.value.ReferenceRateTypeID,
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
      //new fields v2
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
      DepositaireCentralID:this._extrasGroup.value.DepositaireCentralID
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
          //"SectorID",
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
          "QuotationTypeID",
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
      } else if (
        [
          "CouponFrequencyID",
          "CouponRate",
          "IsFloating",
          "InterestAdjustment",
          "ReferenceDate",
          "IndexationRateId",
          "TenorID",
          "IrregularCoupon",
          "InterestStartDate",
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
          "PriceQuotationModeID",
          "ValidationStatusID",
          "QuotationTypeID",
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
    console.log(obj);
    return Object.keys(obj).map((x) => obj[x]);
  }
}
