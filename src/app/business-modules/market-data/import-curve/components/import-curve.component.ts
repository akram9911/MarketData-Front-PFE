import { Component, OnInit } from "@angular/core";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { IntradayService } from "../../common/services/intraday.service";
import { TransactionCurveService } from "../../rates/services/transaction-curve.service";

@Component({
  selector: "app-import-curve",
  templateUrl: "./import-curve.component.html",
  styleUrls: ["./import-curve.component.scss"],
})
export class ImportCurveComponent implements OnInit {
  isLoading = false;
  errors;
  criteria = {
    Curve: "BAM",
    TradeDate: null,
    TradeDateBkam: null,
    ForceUpdate: false,
  };
  csvFile = [];

  constructor(
    private sss: SidebarStateService,
    private snackbar: MatSnackBar,
    private transactionCurveService: TransactionCurveService,
    private intradayService: IntradayService
  ) {
    this.sss.setIsNavDisabled(false);
  }

  ngOnInit(): void {}

  uploadedfiles(ev) {
    this.csvFile = ev;
  }

  submit(): void {
    if (this.criteria.Curve != null && this.criteria.TradeDate != null) {
      this.isLoading = true;
      if (this.criteria.Curve == "BAM") {
        this.transactionCurveService
          .UploadTransactionCurve(this.criteria, this.csvFile)
          .subscribe(
            (res) => {
              this.snackbar.open(
                "BAM File has been imported correctly! ",
                "Ok"
              );
              this.isLoading = false;
            },
            (err) => {
              this.errors = err;
              this.isLoading = false;
            }
          );
      } else {
        this.intradayService
          .UploadTMPBkamCurve(this.criteria, this.csvFile)
          .subscribe(
            (res) => {
              this.snackbar.open(
                "TMP Bkam File has been imported correctly! ",
                "Ok"
              );
              this.isLoading = false;
            },
            (err) => {
              this.errors = err;
              this.isLoading = false;
            }
          );
      }
    }
  }
}
