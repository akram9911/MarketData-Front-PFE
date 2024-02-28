import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormArray, UntypedFormBuilder } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { CurveResultService } from "../../components/curve-type-config/services/curve-result.service";

@Component({
  selector: "app-fxforward-spread",
  templateUrl: "./fxforward-spread.component.html",
  styleUrls: ["./fxforward-spread.component.scss"],
})
export class FxforwardSpreadComponent implements OnInit {
  spreadsForm: UntypedFormArray;
  loading = true;
  constructor(
    public dialogRef: MatDialogRef<FxforwardSpreadComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: UntypedFormBuilder,
    private curveResultService: CurveResultService
  ) {}

  ngOnInit(): void {
    if (this.data.spreads.length > 0) {
      this.spreadsForm = this.fb.array(
        this.data.spreads.map((x) => {
          return this.fb.group({
            Tenor: [{ value: x?.Tenor, disabled: true }],
            Spread: x?.Spread,
          });
        })
      );
      this.loading = false;
    } else {
      if (this.data.source !== "SwapDeal") {
        this.curveResultService.GetById(this.data?.curveResultId).subscribe(
          (res) => {
            this.spreadsForm = this.fb.array(
              res.Tenors.map((x) => {
                return this.fb.group({
                  Tenor: [{ value: x?.Name, disabled: true }],
                  Spread: null,
                });
              })
            );
            this.loading = false;
          },
          (err) => {
            this.spreadsForm = this.fb.array([]);
          }
        );
      } else {
        this.loading = false;
      }
    }
  }

  fillSpreads(spread): void {
    this.spreadsForm.controls.map((x) => x.patchValue({ Spread: spread }));
  }

  save(): void {
    this.dialogRef.close({
      status: DialogResponseStatus.Success,
      data: this.spreadsForm.getRawValue(),
    });
  }

  cancel(): void {
    this.dialogRef.close({ status: DialogResponseStatus.Cancel });
  }
}
