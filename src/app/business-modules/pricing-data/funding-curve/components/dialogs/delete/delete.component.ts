import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { FundingCurveMADService } from "../../../services/fundingcurve-mad.service";
import { FundingCurveEURService } from "../../../services/fundingcurve-eur.service";
import { FundingCurveUSDService } from "../../../services/fundingcurve-usd.service";
import { FundingCurveGBPService } from "../../../services/fundingcurve-gbp.service";
import { FundingCurveAEDService } from "../../../services/fundingcurve-aed.service";
import { FundingCurveJPYService } from "../../../services/fundingcurve-jpy.service";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  _fundingCurveService;

  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _fcservicemad: FundingCurveMADService,
    private _fcserviceeur: FundingCurveEURService,
    private _fcserviceusd: FundingCurveUSDService,
    private _fcservicegbp: FundingCurveGBPService,
    private _fcserviceaed: FundingCurveAEDService,
    private _fcservicejpy: FundingCurveJPYService
  ) {}

  ngOnInit() {
    switch (this.data.currency) {
      case "MAD":
        this._fundingCurveService = this._fcservicemad;
        break;
      case "EUR":
        this._fundingCurveService = this._fcserviceeur;
        break;
      case "USD":
        this._fundingCurveService = this._fcserviceusd;
        break;
      case "GBP":
        this._fundingCurveService = this._fcservicegbp;
        break;
      case "JPY":
        this._fundingCurveService = this._fcservicejpy;
        break;
      case "AED":
        this._fundingCurveService = this._fcserviceaed;
        break;
      default:
        break;
    }
  }

  Delete() {
    // Call to the service
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
