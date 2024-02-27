import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { DialogResponse, DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  BasicFactoryService,
  BasicTypes,
} from "../../../basic/services/basic-factory.service";
import { BasicModel } from "../../../common/basic.model";
import { BondService } from "../../services/bond.service";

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
    private bondDealService: BondService,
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
      BondDealKPLUSID: [, [ServerValidation]],
      DealStatusId: [, [ServerValidation]],
      InputModeId: [, [ServerValidation]],
      BondISIN: [, [ServerValidation]],
      Quantity: [, [ServerValidation]],
      Yield: [, [ServerValidation]],
      Price: [, [ServerValidation]],
      CorrespondantId: [, [ServerValidation]],
      CurrencyId: [, [ServerValidation]],
      PurposeId: [, [ServerValidation]],
      SellerId: [, [ServerValidation]],
      ValueDate: [, [ServerValidation]],
      ClearingModeId: [, [ServerValidation]],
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
    this.bondDealService.GetById(this.data.element.ID).subscribe((res) => {
      this.editForm.patchValue({
        BondDealKPLUSID: res.BondDealKPLUSID,
        DealStatusId: res.DealStatusId,
        InputModeId: res.InputModeId,
        BondISIN: res.BondISIN,
        Quantity: res.Quantity,
        Yield: res.Yield,
        Price: res.Price,
        CorrespondantId: res.CorrespondantId,
        CurrencyId: res.CurrencyId,
        PurposeId: res.PurposeId,
        SellerId: res.SellerId,
        ValueDate: res.ValueDate,
        ClearingModeId: res.ClearingModeId,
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
    const bondDeal = this.editForm.value;
    bondDeal.LastModification = new Date();
    this.bondDealService.Edit(bondDeal, this.data.element.ID).subscribe(res => {
      this.dialogRef.close({ status : DialogResponseStatus.Success} as DialogResponse);
    }, err => {
      this.errors = err;
    });
  }
}
