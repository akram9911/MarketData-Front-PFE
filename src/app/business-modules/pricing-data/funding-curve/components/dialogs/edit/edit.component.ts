import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { FundingCurveMADService } from "../../../services/fundingcurve-mad.service";
import { FundingCurveEURService } from "../../../services/fundingcurve-eur.service";
import { FundingCurveUSDService } from "../../../services/fundingcurve-usd.service";
import { FundingCurveGBPService } from "../../../services/fundingcurve-gbp.service";
import { FundingCurveAEDService } from "../../../services/fundingcurve-aed.service";
import { FundingCurveJPYService } from "../../../services/fundingcurve-jpy.service";
import { Currency, CurrencyMap } from "../../../../common/enums/currency.enum";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  _fundingCurveService;
  currenciesMap = CurrencyMap;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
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
        break;
      case Currency.EUR:
        this._fundingCurveService = this._fcserviceeur;
        break;
      case Currency.USD:
        this._fundingCurveService = this._fcserviceusd;
        break;
      case Currency.GBP:
        this._fundingCurveService = this._fcservicegbp;
        break;
      case Currency.JPY:
        this._fundingCurveService = this._fcservicejpy;
        break;
      case Currency.AED:
        this._fundingCurveService = this._fcserviceaed;
        break;
      default:
        break;
    }
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  submit() {
    this._fundingCurveService
      .Update(this.data.element.ID, this.data)
      .subscribe();
  }
}
