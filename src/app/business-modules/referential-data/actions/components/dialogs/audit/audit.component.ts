import { Component, OnInit, ViewChild, Inject } from "@angular/core";
import { EquityAudit } from "../../../models/equity-audit.model";
import { EquityAuditService } from "../../../services/audit/equity-audit.service";
import * as moment from "moment";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacyPaginator as MatPaginator } from "@angular/material/legacy-paginator";
import { MatSort } from "@angular/material/sort";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";

const COLUMNS: string[] = [
  "EquityAuditID",
  "RowVersion",
  "ID",
  "CreatedDate",
  "AuditOperation",
  "UserName",
  "CreatedOn",
  "Isin",
  "Ticker",
  "Quotation",
  "Description",
  "IntroductionDate",
  "EntitlementDate",
  "FirstQuotationDate",
  "InitialFaceValue",
  "InitialNumberOfShares",
  "IsDelisted",
  "DelistingDate",
  "CurrentFaceValue",
  "CurrentFaceValueDate",
  "AssetClassID",
  "EquityClassID",
  "EquityTypeID",
  "CurrencyID",
  "IssuerID",
  "SectorID",
  "StockExchangeID",
  "QuotationModeID",
  "CentralizingAgentID",
  "DividendFrequencyID",
  "FormID",
  "IsDematerialized",
  "Operations",
];
@Component({
  selector: "app-audit",
  templateUrl: "./audit.component.html",
  styleUrls: ["./audit.component.scss"],
})
export class AuditComponent extends TerminateComponent implements OnInit {
  displayedColumns = COLUMNS;

  columnsToBeDisplayed = [
    "EquityAuditID",
    "RowVersion",
    "ID",
    "CreatedDate",
    "AuditOperation",
    "UserName",
    "CreatedOn",
    "Operations",
  ];
  selectAllColumnsToggle = false;
  query = "";

  dataSource: MatTableDataSource<EquityAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _equityAuditService: EquityAuditService
  ) {
    super();
  }

  ngOnInit() {
    this.listAudit();
  }

  listAudit() {
    this._equityAuditService
      .GetAudit(this.data.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.dataSource = new MatTableDataSource(res);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      });
  }

  restore(element: EquityAudit) {
    this._equityAuditService
      .Restore(this.data.ID, element.EquityAuditID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close(1);
        },
        (err) => {
          this.dialogRef.close(-1);
        }
      );
  }

  isDate(e) {
    return (
      moment(e, "YYYY-MM-DDTHH:mm:ss.SSSSSSS", true).isValid() ||
      moment(e, "YYYY-MM-DDTHH:mm:ss", true).isValid()
    );
  }

  toggleAll() {
    this.selectAllColumnsToggle = !this.selectAllColumnsToggle;
    if (this.selectAllColumnsToggle) {
      this.columnsToBeDisplayed = this.displayedColumns;
      return;
    }
    this.columnsToBeDisplayed = [
      "EquityAuditID",
      "RowVersion",
      "ID",
      "CreatedDate",
      "AuditOperation",
      "UserName",
      "CreatedOn",
      "Operations",
    ];
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
