import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { ServerValidation } from "src/app/business-modules/referential-data/components/corporate-action/dialogs/add/add.component";
import { DialogResponse, DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { ZeroCoupon } from "../../models/zero-coupon.model";
import { ZeroCouponService } from "../../services/zero-coupon.service";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  errors;
  addForm: FormGroup;
  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ZeroCoupon,
    private zcService: ZeroCouponService,
    private fb: FormBuilder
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
