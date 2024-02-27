import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import {
  DialogResponseStatus,
  DialogResponse,
} from "src/app/core/ui/models/dialog-response.model";
import {
  BasicFactoryService,
  BasicTypes,
} from "../../../basic/services/basic-factory.service";
import { BasicModel } from "../../../common/basic.model";
import { RepoService } from "../../services/repo.service";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  editForm: UntypedFormGroup;
  basicListsMap: Map<number, BasicModel[]>;
  BasicTypes = BasicTypes;
  errors;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: UntypedFormBuilder,
    private repoDealService: RepoService,
    private basicFactory: BasicFactoryService
  ) {}

  ngOnInit(): void {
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
      RepoDealKPLUSId: [, [ServerValidation]],
      BondISIN: [, [ServerValidation]],

      GlobalAmount: [, [ServerValidation]],
      Basis: [, [ServerValidation]],
      Indexation: [, [ServerValidation]],
      FixedRate: [, [ServerValidation]],
      ForwardAmount: [, [ServerValidation]],

      TradeDate: [, [ServerValidation]],
      ValueDate: [, [ServerValidation]],
      MaturityDate: [, [ServerValidation]],

      StartDate: [, [ServerValidation]],
      EndDate: [, [ServerValidation]],

      Accrued: [, [ServerValidation]],
      Yield: [, [ServerValidation]],
      FaceAmount: [, [ServerValidation]],
      Quantity: [, [ServerValidation]],
      GrossAmount: [, [ServerValidation]],
      Haircut: [, [ServerValidation]],
      Price: [, [ServerValidation]],
      ForwardPrice: [, [ServerValidation]],
      ForwardYield: [, [ServerValidation]],

      UserIdLast: [, [ServerValidation]],
      UserId: [, [ServerValidation]],
      FolderId: [, [ServerValidation]],
      CounterPartyId: [, [ServerValidation]],
      CurrencyId: [, [ServerValidation]],
      DealStatusId: [, [ServerValidation]],
      DealTypeId: [, [ServerValidation]],
      InputModeId: [, [ServerValidation]],
    });
  }

  patchForm(): void {
    this.repoDealService.GetById(this.data.element.ID).subscribe((res) => {
      this.editForm.patchValue({
        RepoDealKPLUSId: res.RepoDealKPLUSId,
        BondISIN: res.BondISIN,
        GlobalAmount: res.GlobalAmount,
        Basis: res.Basis,
        Indexation: res.Indexation,
        FixedRate: res.FixedRate,
        ForwardAmount: res.ForwardAmount,
        TradeDate: res.TradeDate,
        ValueDate: res.ValueDate,
        MaturityDate: res.MaturityDate,
        StartDate: res.StartDate,
        EndDate: res.EndDate,
        Accrued: res.Accrued,
        Yield: res.Yield,
        FaceAmount: res.FaceAmount,
        Quantity: res.Quantity,
        GrossAmount: res.GrossAmount,
        Haircut: res.Haircut,
        Price: res.Price,
        ForwardPrice: res.ForwardPrice,
        ForwardYield: res.ForwardYield,
        UserIdLast: res.UserIdLast,
        UserId: res.UserId,
        FolderId: res.FolderId,
        CounterPartyId: res.CounterPartyId,
        CurrencyId: res.CurrencyId,
        DealStatusId: res.DealStatusId,
        DealTypeId: res.DealTypeId,
        InputModeId: res.InputModeId,
      });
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

  onNoClick(): void {
    this.dialogRef.close();
  }

  submit(): void {
    const repoDeal = this.editForm.value;
    repoDeal.LastModification = new Date();
    this.repoDealService.Edit(repoDeal, this.data.element.ID).subscribe(
      (res) => {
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
