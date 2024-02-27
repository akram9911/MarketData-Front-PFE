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
import { FxSpotService } from "../../services/fxspot.service";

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
    private fxSpotService: FxSpotService,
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
      SpotDealKPLUSID: [, [ServerValidation]],
      SpotRate: [, [ServerValidation]],
      AmountCcy1: [, [ServerValidation]],
      CurrencyId1: [, [ServerValidation]],
      CurrencyId2: [, [ServerValidation]],
      ValueDate: [, [ServerValidation]],
      ClearingModeId: [, [ServerValidation]],
      DealStatusId: [, [ServerValidation]],
      InputModeId: [, [ServerValidation]],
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
    this.fxSpotService.GetById(this.data.element.ID).subscribe(
      (res) => {
        this.editForm.patchValue({
          SpotDealKPLUSID: res.SpotDealKPLUSID,
          SpotRate: res.SpotRate,
          AmountCcy1: res.AmountCcy1,
          CurrencyId1: res.CurrencyId1,
          CurrencyId2: res.CurrencyId2,
          ValueDate: res.ValueDate,
          ClearingModeId: res.ClearingModeId,
          DealStatusId: res.DealStatusId,
          InputModeId: res.InputModeId,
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
    const fxSpotDeal = this.editForm.value;
    fxSpotDeal.LastModification = new Date();
    this.fxSpotService.Edit(fxSpotDeal, this.data.element.ID).subscribe(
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
