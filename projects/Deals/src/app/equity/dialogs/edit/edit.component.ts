import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormGroup, UntypedFormBuilder } from "@angular/forms";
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
import { EquityService } from "../../services/equity.service";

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
    private equityDealService: EquityService,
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
      EquityDealKPLUSID: [, [ServerValidation]],
      DealStatusId: [, [ServerValidation]],
      InputModeId: [, [ServerValidation]],
      EquityISIN: [, [ServerValidation]],
      Quantity: [, [ServerValidation]],
      Price: [, [ServerValidation]],
      NetBrokerage: [, [ServerValidation]],
      GrossBrokerage: [, [ServerValidation]],
      BrokerId: [, [ServerValidation]],
      SettlementDate: [, [ServerValidation]],
      ClearingModeId: [, [ServerValidation]],
      CurrencyId: [, [ServerValidation]],
      DealTypeId: [, [ServerValidation]],
      TradeDate: [, [ServerValidation]],
      LastModification: [, [ServerValidation]],
      CptyId: [, [ServerValidation]],
      FolderId: [, [ServerValidation]],
      UserId: [, [ServerValidation]],
      UserIdLast: [, [ServerValidation]],
      Comment: [, [ServerValidation]],
    });
  }

  patchForm(): void {
    this.equityDealService.GetById(this.data.element.ID).subscribe((res) => {
      this.editForm.patchValue({
        EquityDealKPLUSID: res.EquityDealKPLUSID,
        DealStatusId: res.DealStatusId,
        InputModeId: res.InputModeId,
        EquityISIN: res.EquityISIN,
        Quantity: res.Quantity,
        Price: res.Price,
        NetBrokerage: res.NetBrokerage,
        GrossBrokerage: res.GrossBrokerage,
        BrokerId: res.BrokerId,
        SettlementDate: res.SettlementDate,
        ClearingModeId: res.ClearingModeId,
        CurrencyId: res.CurrencyId,
        DealTypeId: res.DealTypeId,
        TradeDate: res.TradeDate,
        LastModification: res.LastModification,
        CptyId: res.CptyId,
        FolderId: res.FolderId,
        UserId: res.UserId,
        UserIdLast: res.UserIdLast,
        Comment: res.Comment,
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
    const equityDeal = this.editForm.value;
    equityDeal.LastModification = new Date();
    this.equityDealService.Edit(equityDeal, this.data.element.ID).subscribe(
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
