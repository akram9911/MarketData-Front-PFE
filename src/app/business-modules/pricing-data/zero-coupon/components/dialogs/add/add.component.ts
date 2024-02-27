import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { DialogResponse, DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { ZeroCoupon } from "../../../models/zero-coupon.model";
import { ZeroCouponService } from "../../../services/zero-coupon.service";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  errors;
  addForm: UntypedFormGroup;
  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ZeroCoupon,
    private zcService: ZeroCouponService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.addForm = this.fb.group({
      MaturityDate : [ , [Validators.required, ServerValidation]],
      TradeDate : [, [Validators.required, ServerValidation]],
      Rate : [0 , [Validators.required, ServerValidation]]
    });
  }

  submit(): void {
    if (this.addForm.valid){
      this.zcService.Add(this.addForm.value).subscribe(res => {
        this.dialogRef.close({
          status : DialogResponseStatus.Success
        } as DialogResponse);
      }, err => {
        this.errors = err;
      });
    }
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

}
