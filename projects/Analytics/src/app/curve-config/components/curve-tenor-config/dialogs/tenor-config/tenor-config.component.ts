import { Component, Inject, OnInit } from "@angular/core";
import { FormArray, FormBuilder } from "@angular/forms";
import {
  MatDialog,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { CurveConfigTenor } from "../../../../common/enums";
import { CurveTenorConfigService } from "../../services/curve-tenor-config.service";
import { TenorConfigService } from "../../services/tenor-config.service";

@Component({
  selector: "app-tenor-config",
  templateUrl: "./tenor-config.component.html",
  styleUrls: ["./tenor-config.component.scss"],
})
export class TenorConfigComponent implements OnInit {
  tenorConfigs = [];
  newTenorConfig = {
    Tenor: "",
    ID: null,
  };
  tenors = CurveConfigTenor;
  errors;

  constructor(
    public dialogRef: MatDialogRef<TenorConfigComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private tenorConfigService: TenorConfigService,
    private snackbar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getAll();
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

  submit(): void {
    let obs =
      this.newTenorConfig.ID !== null
        ? this.tenorConfigService.Update(
            this.newTenorConfig.ID,
            this.newTenorConfig
          )
        : this.tenorConfigService.Add(this.newTenorConfig);

    obs.subscribe(
      (res) => {
        this.snackbar.open(
          "Tenor Config has been updated successfully !",
          "Ok",
          { duration: 2000 }
        );
        this.getAll()
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  Update(element) {
    this.newTenorConfig = {
      ID: element.ID,
      Tenor: element.Tenor,
    };
  }

  Delete(element) {
    this.dialog
      .open(DeleteComponent, {
        data: {
          id: element.ID,
          service: this.tenorConfigService,
        },
      })
      .afterClosed()
      .subscribe((res) => {
        this.getAll();
      });
  }
}
