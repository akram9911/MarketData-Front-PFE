import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { FundingCurveMADService } from "../../../services/fundingcurve-mad.service";
import { FundingCurveEURService } from "../../../services/fundingcurve-eur.service";
import { FundingCurveUSDService } from "../../../services/fundingcurve-usd.service";
import { FundingCurveGBPService } from "../../../services/fundingcurve-gbp.service";
import { FundingCurveAEDService } from "../../../services/fundingcurve-aed.service";
import { FundingCurveJPYService } from "../../../services/fundingcurve-jpy.service";
import {
  FundingCurveMAD,
  FundingCurveEUR,
  FundingCurveUSD,
  FundingCurveGBP,
  FundingCurveJPY,
  FundingCurveAED,
} from "../../../models/fundingcurve";
import { Currency, CurrencyMap } from "../../../../common/enums/currency.enum";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  _fundingCurveService;
  // the new model to be added
  fc = null;

  currenciesMap = CurrencyMap;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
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
      case Currency.MAD:
        this._fundingCurveService = this._fcservicemad;
        this.fc = new FundingCurveMAD();
        break;
      case Currency.EUR:
        this._fundingCurveService = this._fcserviceeur;
        this.fc = new FundingCurveEUR();
        break;
      case Currency.USD:
        this._fundingCurveService = this._fcserviceusd;
        this.fc = new FundingCurveUSD();
        break;
      case Currency.GBP:
        this._fundingCurveService = this._fcservicegbp;
        this.fc = new FundingCurveGBP();
        break;
      case Currency.JPY:
        this._fundingCurveService = this._fcservicejpy;
        this.fc = new FundingCurveJPY();
        break;
      case Currency.AED:
        this._fundingCurveService = this._fcserviceaed;
        this.fc = new FundingCurveAED();
        break;
      default:
        break;
    }
  }

  onNoClick() {
    this.dialogRef.close();
  }

  submit() {
    this._fundingCurveService.Add(this.fc).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        this.dialogRef.close(0);
      }
    );
  }
}
