import { AfterContentChecked, Component, Inject, OnInit } from "@angular/core";
import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import {
  BasicFactoryService,
  BasicTypes,
} from "../../../basic/services/basic-factory.service";
import { BasicModel } from "../../../common/basic.model";
import {
  DealStatusService,
  InputModeService,
  UserService,
} from "../../../common/basic.service";
import { IamDealDto } from "../../../interbank/models/iamDeal.model";
import { SwapDeal, SwapDealDto, SwapLeg } from "../../models/swap.model";
import { SwapLegService } from "../../services/swap-leg.service";
import { SwapScheduleService } from "../../services/swap-schedule.service";
import { SwapDealService } from "../../services/swap.service";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  editForm: UntypedFormGroup;
  basicListsMap: Map<number, BasicModel[]>;
  BasicTypes = BasicTypes;
  swap: SwapDeal;

  isLoading = true;
  errors;
  filledSwapLegs = false;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: UntypedFormBuilder,
    private swapDealService: SwapDealService,
    private swapLegService: SwapLegService,
    private swapScheduleService: SwapScheduleService,
    private basicFactory: BasicFactoryService
  ) {}

  ngOnInit() {
    this.initForm();
    this.patchForm();

    this.basicListsMap = new Map<number, BasicModel[]>([
      [BasicTypes.ClearingMode, []],
      [BasicTypes.CounterParty, []],
      [BasicTypes.LegType, []],
      [BasicTypes.Folder, []],
      [BasicTypes.FloatingRate, []],
      [BasicTypes.User, []],
      [BasicTypes.Currency, []],
      [BasicTypes.Seller, []],
      [BasicTypes.Purpose, []],
      [BasicTypes.Correspondant, []],
      [BasicTypes.DealStatus, []],
      [BasicTypes.DealType, []],
      [BasicTypes.InputMode, []],
      [BasicTypes.Broker, []],
    ]);
    this.fillLists();
  }

  initForm(): void {
    this.editForm = this.fb.group({
      Swap: this.fb.group({
        KPLUSDealId: [, [ServerValidation]],
        DealStatusId: [, [ServerValidation]],
        InputModeId: [, [ServerValidation]],
        TradeDate: [, [ServerValidation]],
        UserId: [, [ServerValidation]],
        UserIdLast: [, [ServerValidation]],
        Comment: [, [ServerValidation]],
        LiquidationDate: [, [ServerValidation]],
        LastModification: [, [ServerValidation]],
      }),
      SwapLegs: this.fb.array([]),
    });
  }

  fillLists(): void {
    Object.keys(BasicTypes).map((key) => {
      if (!isNaN(Number(key))) {
        const service = this.basicFactory.Get(Number(key));
        service.getAll().subscribe(
          (res) => {
            this.basicListsMap.set(Number(key), res);
          },
          (err) => {
            this.basicListsMap.set(Number(key), []);
          }
        );
      }
    });
  }

  patchForm(): void {
    this.swapDealService.GetById(this.data.element.ID).subscribe(
      (res) => {
        this.swap = res;
        // Patch main swap deal form value
        this.editForm.controls.Swap.patchValue({
          KPLUSDealId: res.KPLUSDealId,
          DealStatusId: res.DealStatusId,
          InputModeId: res.InputModeId,
          TradeDate: res.TradeDate,
          UserId: res.UserId,
          UserIdLast: res.UserIdLast,
          Comment: res.Comment,
          LiquidationDate: res.LiquidationDate,
          LastModification: res.LastModification,
        });
        this.isLoading = false;
        //this.FillSwapLegs();
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  FillSwapLegs(): void {
    if (!this.filledSwapLegs) {
      this.swap.SwapLegs.map((leg) => {
        this.addSwapLeg(leg);
      });
      this.isLoading = false;
    }
  }

  get swapLegs(): UntypedFormArray {
    return this.editForm.controls.SwapLegs as UntypedFormArray;
  }
  addSwapLeg(swapLeg: SwapLeg): void {
    const legFormGroup = this.fb.group({
      ID: [swapLeg.ID],
      Indexation: [swapLeg.Indexation || null, [ServerValidation]],
      AdditiveMargin: [swapLeg.AdditiveMargin || null, [ServerValidation]],
      MultiplyMargin: [swapLeg.MultiplyMargin || null, [ServerValidation]],
      FixedRate: [swapLeg.FixedRate || null, [ServerValidation]],
      Basis: [swapLeg.Basis || null, [ServerValidation]],
      Frequency: [swapLeg.Frequency || null, [ServerValidation]],

      StartDate: [swapLeg.StartDate || null, [ServerValidation]],
      MaturityDate: [swapLeg.MaturityDate || null, [ServerValidation]],

      PrincipalAmount: [swapLeg.PrincipalAmount || null, [ServerValidation]],
      AmortizingType: [swapLeg.AmortizingType || null, [ServerValidation]],
      AmortizingRate: [swapLeg.AmortizingRate || null, [ServerValidation]],
      AmortizationFrequency: [
        swapLeg.AmortizationFrequency || null,
        [ServerValidation],
      ],
      ResetInArrears: [swapLeg.ResetInArrears || null, [ServerValidation]],
      InterestCalcMethod: [
        swapLeg.InterestCalcMethod || null,
        [ServerValidation],
      ],
      PaymentLag: [swapLeg.PaymentLag || null, [ServerValidation]],
      PaymentLagType: [swapLeg.PaymentLagType || null, [ServerValidation]],
      BusinessDayConv: [swapLeg.BusinessDayConv || null, [ServerValidation]],
      EndDateBusinessDayConv: [
        swapLeg.EndDateBusinessDayConv || null,
        [ServerValidation],
      ],
      NominalExchange: [swapLeg.NominalExchange || null, [ServerValidation]],
      IsPrincipalReset: [swapLeg.IsPrincipalReset || null, [ServerValidation]],
      Netting: [swapLeg.Netting || null, [ServerValidation]],

      CurrencyId: [swapLeg.CurrencyId || null, [ServerValidation]],
      FloatingRateId: [swapLeg.FloatingRateId || null, [ServerValidation]],
      FolderId: [swapLeg.FolderId || null, [ServerValidation]],
      CptyId: [swapLeg.CptyId || null, [ServerValidation]],
      SwapDealId: [swapLeg.SwapDealId || null, [ServerValidation]],
      LegTypeId: [swapLeg.LegTypeId || null, [ServerValidation]],

      /* Floor: [swapLeg.Floor, [ServerValidation]],
      Cap: [swapLeg.Cap, [ServerValidation]],
      LockoutDate: [swapLeg.LockoutDate, [ServerValidation]],
      FixedAmount: [swapLeg.FixedAmount, [ServerValidation]],
      ScheduleGeneration: [swapLeg.ScheduleGeneration, [ServerValidation]],
      IrregularCoupon: [swapLeg.IrregularCoupon, [ServerValidation]],
      ValuationCurrencyId: [swapLeg.ValuationCurrencyId, [ServerValidation]],
      FixingFrequency: [swapLeg.FixingFrequency, [ServerValidation]], */
      SwapSchedules: this.fb.array([]),
    });
    if (swapLeg.SwapSchedules.length > 0) {
      swapLeg.SwapSchedules.map((schedule) => {
        (legFormGroup.controls.SwapSchedules as UntypedFormArray).push(
          this.addSwapSchedule(schedule)
        );
      });
    }
    this.swapLegs.push(legFormGroup);
  }
  swapSchedules(swapLegIdx): UntypedFormArray {
    return this.editForm.controls.SwapLegs[swapLegIdx].controls
      .SwapSchedules as UntypedFormArray;
  }
  addSwapSchedule(swapSchedule): UntypedFormGroup {
    return this.fb.group({
      ID: [swapSchedule.ID || null, [ServerValidation]],
      EndDate: [swapSchedule.EndDate || null, [ServerValidation]],
      CashFlowType: [swapSchedule.CashFlowType || null, [ServerValidation]],
      PeriodType: [swapSchedule.PeriodType || null, [ServerValidation]],
      StartDate: [swapSchedule.StartDate || null, [ServerValidation]],
      PaymentDate: [swapSchedule.PaymentDate || null, [ServerValidation]],
      FixingDate: [swapSchedule.FixingDate || null, [ServerValidation]],
      Indexation: [swapSchedule.Indexation || null, [ServerValidation]],
      Principal: [swapSchedule.Principal || null, [ServerValidation]],
      CashFlow: [swapSchedule.CashFlow || null, [ServerValidation]],
      Rate: [swapSchedule.Rate || null, [ServerValidation]],
      AdditiveMargin: [swapSchedule.AdditiveMargin || null, [ServerValidation]],
      MultiplyMargin: [swapSchedule.MultiplyMargin || null, [ServerValidation]],
      Strike: [swapSchedule.Strike || null, [ServerValidation]],
      MinimumRate: [swapSchedule.MinimumRate || null, [ServerValidation]],
      MaximumRate: [swapSchedule.MaximumRate || null, [ServerValidation]],
      ForwardStartDate: [
        swapSchedule.ForwardStartDate || null,
        [ServerValidation],
      ],
      ForwardEndDate: [swapSchedule.ForwardEndDate || null, [ServerValidation]],
      SwapLegId: [swapSchedule.SwapLegId || null, [ServerValidation]],
      FloatingRateId: [swapSchedule.FloatingRateId || null, [ServerValidation]],
    });
  }

  submit(): void {
    this.swapDealService
      .Update(this.swap.ID, this.editForm.value.Swap as SwapDealDto)
      .subscribe(
        (res) => {
          if (this.swapLegs.length > 0) {
            this.swapLegs.value.map((leg) => {
              this.swapLegService.Update(leg.ID, leg).subscribe((legRes) => {
                this.dialogRef.close({
                  status: DialogResponseStatus.Success,
                } as DialogResponse);
              });
            });
          }
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
          } as DialogResponse);
        },
        (err) => {
          this.errors = err;
        }
      );
  }
}
