import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { DialogResponse, DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  BasicFactoryService,
  BasicTypes,
} from "../../../basic/services/basic-factory.service";
import { BasicModel } from "../../../common/basic.model";
import { FxForwardService } from "../../services/fxforward.service";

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
    private fxForwardService: FxForwardService,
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
      ForwardDealKPLUSID: [, [ServerValidation]],
      SpotRate: [, [ServerValidation]],
      AmountCcy1: [, [ServerValidation]],
      ForwardRate: [, [ServerValidation]],
      Maturity: [, [ServerValidation]],
      CurrencyId1: [, [ServerValidation]],
      CurrencyId2: [, [ServerValidation]],
      ValueDate: [, [ServerValidation]],
      DealStatusId: [, [ServerValidation]],
      InputModeId: [, [ServerValidation]],
      ClearingModeId: [, [ServerValidation]],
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
    this.fxForwardService.GetById(this.data.element.ID).subscribe(
      (res) => {
        this.editForm.patchValue({
          ForwardDealKPLUSID: res.ForwardDealKPLUSID,
          SpotRate: res.SpotRate,
          AmountCcy1: res.AmountCcy1,
          ForwardRate: res.ForwardRate,
          Maturity: res.Maturity,
          CurrencyId1: res.CurrencyId1,
          CurrencyId2: res.CurrencyId2,
          ValueDate: res.ValueDate,

          DealStatusId: res.DealStatusId,
          InputModeId: res.InputModeId,
          ClearingModeId: res.ClearingModeId,
          TradeDate: res.TradeDate,
          LastModification: res.LastModification,
          CptyId: res.CptyId,
          FolderId: res.FolderId,
          UserId: res.UserId,
          UserIdLast: res.UserIdLast,
          Comment: res.Comment,
        });
      },
      (err) => {
        this.errors = err;
      }
    );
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
    const fxForwardDeal = this.editForm.value;
    fxForwardDeal.LastModification = new Date();
    this.fxForwardService.Edit(fxForwardDeal, this.data.element.ID).subscribe(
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
