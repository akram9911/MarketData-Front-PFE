import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import {
  DialogResponseStatus,
  DialogResponse,
} from "src/app/core/ui/models/dialog-response.model";
import { BamCurveExtended } from "../../../models/bam-curve-extended.model";
import { BamCurveExtendedService } from "../../../services/bam-curve-extended.service";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  addForm: UntypedFormGroup;
  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: BamCurveExtended,
    private bamCurveExtendedService: BamCurveExtendedService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.addForm = this.fb.group({
      MaturityDate: [, [Validators.required, ServerValidation]],
      TradeDate: [, [Validators.required, ServerValidation]],
      Rate: [0, [Validators.required, ServerValidation]],
    });
  }

  submit(): void {
    if (this.addForm.valid) {
      this.bamCurveExtendedService.Add(this.addForm.value).subscribe(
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

  onNoClick(): void {
    this.dialogRef.close();
  }
}
