import { Component, Inject, OnInit } from "@angular/core";
import { FormArray, FormBuilder } from "@angular/forms";
import {
  MatLegacyDialog as MatDialog,
  MatLegacyDialogRef as MatDialogRef,
  MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA,
} from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { CurveConfigTenor } from "../../../../common/enums";
import { CurveResultService } from "../../../curve-type-config/services/curve-result.service";
import { CurveTenorConfigService } from "../../../curve-tenor-config/services/curve-tenor-config.service";
import { TenorConfigService } from "../../../curve-tenor-config/services/tenor-config.service";

@Component({
  selector: "app-tenor-config",
  templateUrl: "./tenor-config.component.html",
  styleUrls: ["./tenor-config.component.scss"],
})
export class TenorConfigComponent implements OnInit {
  tenorConfigs = [];
  selectedTenors = [];
  errors;

  constructor(
    public dialogRef: MatDialogRef<TenorConfigComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private tenorConfigService: TenorConfigService,
    private curveResultService: CurveResultService,
    private snackbar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.getAll();
    // console.log(this.data)
    this.selectedTenors = this.data.Tenors.map((x) => x.ID);
  }

  getAll(): void {
    this.tenorConfigService.GetAll().subscribe(
      (res) => {
        this.tenorConfigs = res;
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  updateTenors(): void {
    this.curveResultService
      .UpdateTenors(this.data.ID, this.selectedTenors)
      .subscribe(
        (res) => {
          this.snackbar.open("Tenors updated successfully !", "Ok", {
            duration: 3000,
          });
          this.dialogRef.close({ status: DialogResponseStatus.Success });
        },
        (err) => {
          this.errors = err;
        }
      );
  }
}
