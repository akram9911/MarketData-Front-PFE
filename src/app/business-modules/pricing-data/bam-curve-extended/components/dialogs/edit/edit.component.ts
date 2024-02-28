import { Component, Inject, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from '@angular/material/legacy-dialog';
import { ServerValidation } from 'src/app/core/forms/validators/custom-validators';
import { DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { ZeroCoupon } from '../../../../zero-coupon/models/zero-coupon.model';
import { ZeroCouponService } from '../../../../zero-coupon/services/zero-coupon.service';
import { BamCurveExtended } from '../../../models/bam-curve-extended.model';
import { BamCurveExtendedService } from '../../../services/bam-curve-extended.service';

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.scss']
})
export class EditComponent implements OnInit {

  errors;
  editForm: UntypedFormGroup;
  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: BamCurveExtended,
    private bamCurveExtendedService: BamCurveExtendedService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.editForm = this.fb.group({
      TradeDate : [this.data.TradeDate , [Validators.required , ServerValidation]],
      MaturityDate : [this.data.MaturityDate , [Validators.required , ServerValidation]],
      Rate : [this.data.Rate , [Validators.required , ServerValidation]],
    });
  }

  submit(): void {
    if (this.editForm.valid) {
      this.bamCurveExtendedService.Update(this.data.ID, this.editForm.value).subscribe(res => {
        this.dialogRef.close({
          status : DialogResponseStatus.Success
        });
      }, err => {
        this.errors = err;
      });
    }
  }

  onNoClick(): void {
    this.dialogRef.close(null);
  }

}
