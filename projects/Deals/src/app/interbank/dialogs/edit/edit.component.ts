import { Component, Inject, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from '@angular/material/legacy-dialog';
import { ServerValidation } from 'src/app/core/forms/validators/custom-validators';
import { DialogResponse, DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { BasicFactoryService, BasicTypes } from '../../../basic/services/basic-factory.service';
import { BasicModel } from '../../../common/basic.model';
import { IamDealService } from '../../services/iamDeal.service';

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.scss']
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
    private iamDealService: IamDealService,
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
      IamDealKPLUSId: [, [ServerValidation]],
      Amount: [, [ServerValidation]],
      Basis: [, [ServerValidation]],
      RateType: [, [ServerValidation]],
      FixedRate: [, [ServerValidation]],
      InterestCalcMethod: [, [ServerValidation]],
      GrossAmount: [, [ServerValidation]],
      ValueRate: [, [ServerValidation]],
      CostOfCarry: [, [ServerValidation]],
      CouponsCumul: [, [ServerValidation]],
      TradeDate: [, [ServerValidation]],
      ValueDate: [, [ServerValidation]],
      MaturityDate: [, [ServerValidation]],

      LastModification: [, [ServerValidation]],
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
    this.iamDealService.GetById(this.data.element.ID).subscribe((res) => {
      this.editForm.patchValue({
        IamDealKPLUSId: res.IamDealKPLUSId,
      Amount: res.Amount,
      Basis: res.Basis,
      RateType: res.RateType,
      FixedRate: res.FixedRate,
      InterestCalcMethod: res.InterestCalcMethod,
      GrossAmount: res.GrossAmount,
      ValueRate: res.ValueRate,
      CostOfCarry: res.CostOfCarry,
      CouponsCumul: res.CouponsCumul,
      TradeDate: res.TradeDate,
      ValueDate: res.ValueDate,
      MaturityDate: res.MaturityDate,
      LastModification: res.LastModification,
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
    const iamDeal = this.editForm.value;
    iamDeal.LastModification = new Date();
    this.iamDealService.Edit(iamDeal, this.data.element.ID).subscribe(res => {
      this.dialogRef.close({ status : DialogResponseStatus.Success} as DialogResponse);
    }, err => {
      this.errors = err;
    });
  }

}
