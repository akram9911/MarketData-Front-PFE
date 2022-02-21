import { Component, Inject, OnInit } from "@angular/core";
import {
  MatDialog,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from "@angular/material/dialog";
import { UpdateBondCurveComponent } from "../../components/bond-curve-type/dialogs/update-bond-curve/update-bond-curve.component";
import { CurveResultService } from "../../components/curve-type-config/services/curve-result.service";
import { UpdateFxforwardCurveTypeComponent } from "../../components/fxforward-curve-type/dialogs/update-fxforward-curve-type/update-fxforward-curve-type.component";
import { UpdateSwapCurveComponent } from "../../components/swap-curve-type/dialogs/update-swap-curve/update-swap-curve.component";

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
  constructor(
    public dialogRef: MatDialogRef<InstrumentResultsDetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private curveResultService: CurveResultService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.displayCols = this.getCols(this.data.instrument);
    this.curveResultService.GetAll().subscribe((res) => {
      this.data.results = this.data.results.map((r) => {
        return {
          ...r.result,
          CurveResult: res.find((x) => x.ID === r.result.CurveResultID),
        };
      });
    });
  }

  getCols(instrument) {
    switch (instrument) {
      case "SwapDeal":
        return this.SWAP_COLS;
      case "BondDeal":
        return this.BOND_COLS;
      case "FxForwardDeal":
        return this.FX_COLS;
    }
  }

  OpenDetails(result) {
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
          .subscribe((res) => {});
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
          .subscribe((res) => {});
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
          .subscribe((res) => {});
        break;
      default:
        break;
    }
  }
}
