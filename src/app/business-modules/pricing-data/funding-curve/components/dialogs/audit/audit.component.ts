import { Component, OnInit, Inject, ViewChild } from "@angular/core";
import { FundingCurveMADAuditService } from "../../../services/audit/fundingcurveaudit-mad.service";
import { FundingCurveEURAuditService } from "../../../services/audit/fundingcurveaudit-eur.service";
import { FundingCurveUSDAuditService } from "../../../services/audit/fundingcurveaudit-usd.service";
import { FundingCurveGBPAuditService } from "../../../services/audit/fundingcurveaudit-gbp.service";
import { FundingCurveAEDAuditService } from "../../../services/audit/fundingcurveaudit-aed.service";
import { FundingCurveJPYAuditService } from "../../../services/audit/fundingcurveaudit-jpy.service";
import { Currency, CurrencyMap } from "../../../../common/enums/currency.enum";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { MatLegacyPaginator as MatPaginator } from "@angular/material/legacy-paginator";
import { MatSort } from "@angular/material/sort";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-audit",
  templateUrl: "./audit.component.html",
  styleUrls: ["./audit.component.scss"],
})
export class AuditComponent implements OnInit {
  displayedColumns: string[] = [];

  dataSource: MatTableDataSource<any>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  _fundingCurveAuditService;

  currenciesMap = CurrencyMap;

  constructor(
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _fcaservicemad: FundingCurveMADAuditService,
    private _fcaserviceeur: FundingCurveEURAuditService,
    private _fcaserviceusd: FundingCurveUSDAuditService,
    private _fcaservicegbp: FundingCurveGBPAuditService,
    private _fcaserviceaed: FundingCurveAEDAuditService,
    private _fcaservicejpy: FundingCurveJPYAuditService
  ) {}

  ngOnInit() {
    this.getFundingCurveAuditService();
    this.listAudit();
  }

  getFundingCurveAuditService() {
    this.displayedColumns = [
      "RowVersion",
      "AuditOperation",
      "CreatedOn",
      "UserName",
      "DiscountFactor",
      "TradeDate",
      "MaturityDate",
      "Rate",
      "Operations",
    ];
    switch (this.data.currency) {
      case Currency.MAD:
        this._fundingCurveAuditService = this._fcaservicemad;
        this.displayedColumns = [
          "AuditID",
          "ID",
          "RowVersion",
          "CreatedOn",
          "CreatedDate",
          "AuditOperation",
          "UserName",
          "TradeDate",
          "MaturityDate",
          "Rate",
          "Operations",
        ];
        break;
      case Currency.EUR:
        this._fundingCurveAuditService = this._fcaserviceeur;
        break;
      case Currency.USD:
        this._fundingCurveAuditService = this._fcaserviceusd;
        break;
      case Currency.GBP:
        this._fundingCurveAuditService = this._fcaservicegbp;
        break;
      case Currency.JPY:
        this._fundingCurveAuditService = this._fcaservicejpy;
        break;
      case Currency.AED:
        this._fundingCurveAuditService = this._fcaserviceaed;
        break;
      default:
        break;
    }
  }

  listAudit() {
    this._fundingCurveAuditService
      .GetAudit(this.data.element.ID)
      .subscribe((data) => {
        this.dataSource = new MatTableDataSource(data);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      });
  }

  Restore(element: any) {
    this._fundingCurveAuditService
      .Restore(
        element.ID,
        element["FundingCurve" + this.data.currency + "AuditID"]
      )
      .subscribe((res) => {
        this.dialogRef.close(1);
      });
  }
}
