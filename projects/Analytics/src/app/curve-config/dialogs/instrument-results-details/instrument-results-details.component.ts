import { Component, Inject, OnInit } from "@angular/core";
import {
  MatLegacyDialog as MatDialog,
  MatLegacyDialogRef as MatDialogRef,
  MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA,
} from "@angular/material/legacy-dialog";
import { ConfirmationDialogComponent } from "src/app/core/ui/components/confirmation-dialog/confirmation-dialog.component";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { UpdateBondCurveComponent } from "../../wizards/update-configuration/instrument-dialogs/update-bond-curve/update-bond-curve.component";
import { CurveResultService } from "../../components/curve-type-config/services/curve-result.service";
import { UpdateFxforwardCurveTypeComponent } from "../../wizards/update-configuration/instrument-dialogs/update-fxforward-curve-type/update-fxforward-curve-type.component";
import { UpdateSwapCurveComponent } from "../../wizards/update-configuration/instrument-dialogs/update-swap-curve/update-swap-curve.component";

@Component({
  selector: "app-instrument-results-details",
  templateUrl: "./instrument-results-details.component.html",
  styleUrls: ["./instrument-results-details.component.scss"],
})
export class InstrumentResultsDetailsComponent implements OnInit {
  curveResults = [];
  displayCols = [];
  SWAP_COLS = ["Curve", "Currency", "CurveResult", "Operations"];
  BOND_COLS = [
    "Curve",
    "Currency",
    "CurveResult",
    "IsBDT",
    "Indexation",
    "Operations",
  ];
  FX_COLS = ["Currency", "CurveResult", "Operations"];
  configurationResults = [];
  constructor(
    public dialogRef: MatDialogRef<InstrumentResultsDetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private curveResultService: CurveResultService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    // console.log(this.data);
    this.displayCols = this.getColumns(this.data.instrument);
    this.curveResultService.GetAll().subscribe((res) => {
      this.curveResults = res;
      this.configurationResults = this.data.results.map((r) => {
        return {
          ...r.result,
          CurveResult: res.find((x) => x.ID === r.result.CurveResultID),
        };
      });
    });
  }

  getColumns(instrument) {
    switch (instrument) {
      case "SwapDeal":
        return this.SWAP_COLS;
      case "BondDeal":
        return this.BOND_COLS;
      case "FxForwardDeal":
        return this.FX_COLS;
    }
  }

  OpenDetails(result, index) {
    switch (this.data.instrument) {
      case "BondDeal":
        this.dialog
          .open(UpdateBondCurveComponent, {
            data: {
              element: result || null,
              update: false,
              folders: this.data.folders,
              deals: this.data.deals || [],
              CurveConfigurationType:
                this.data.deals?.length > 0 ? "DealsIds" : "Folder",
            },
            width: "90%",
          })
          .afterClosed()
          .subscribe((res) => {
            // console.log(res)
            if (res.status === DialogResponseStatus.Success) {
              this.configurationResults[index] = {
                ...res.data,
                CurveResult: this.curveResults.find(
                  (x) => x.ID === res.data.CurveResultID
                ),
              };
              this.configurationResults = [...this.configurationResults];
            }
          });
        break;
      case "SwapDeal":
        this.dialog
          .open(UpdateSwapCurveComponent, {
            data: {
              element: result || null,
              update: false,
              folders: this.data.folders,
              deals: this.data.deals || [],
              CurveConfigurationType:
                this.data.deals?.length > 0 ? "DealsIds" : "Folder",
            },
            width: "90%",
          })
          .afterClosed()
          .subscribe((res) => {
            if (res.status === DialogResponseStatus.Success) {
              this.configurationResults[index] = {
                ...res.data,
                CurveResult: this.curveResults.find(
                  (x) => x.ID === res.data.CurveResultID
                ),
              };
              this.configurationResults = [...this.configurationResults];
            }
          });
        break;
      case "FxForwardDeal":
        this.dialog
          .open(UpdateFxforwardCurveTypeComponent, {
            data: {
              element: result || null,
              update: false,
              folders: this.data.folders,
              deals: this.data.deals || [],
              CurveConfigurationType:
                this.data.deals?.length > 0 ? "DealsIds" : "Folder",
            },
            width: "90%",
          })
          .afterClosed()
          .subscribe((res) => {
            if (res.status === DialogResponseStatus.Success) {
              this.configurationResults[index] = {
                ...res.data,
                CurveResult: this.curveResults.find(
                  (x) => x.ID === res.data.CurveResultID
                ),
              };
              this.configurationResults = [...this.configurationResults];
            }
          });
        break;
      default:
        break;
    }
  }

  DeleteItem(index) {
    this.dialog
      .open(ConfirmationDialogComponent, {
        data: {
          message: "Are you sure you want to delete this configuration ?",
        },
        disableClose: true,
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.configurationResults.splice(index, 1);
          this.configurationResults = [...this.configurationResults];
        }
      });
  }

  ok() {
    this.dialogRef.close({
      status: DialogResponseStatus.Success,
      results: this.configurationResults,
    });
  }

  cancel() {
    this.dialogRef.close({
      status: DialogResponseStatus.Cancel,
    });
  }
}
