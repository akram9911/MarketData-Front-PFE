import { Component, Inject, OnInit, ViewChild } from "@angular/core";
import * as moment from "moment";
import { takeUntil } from "rxjs/operators";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { NOTIFICATION_RESTORED_ELEMENT } from "src/app/core/ui/helpers/notification-messages";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { CurveConfigRicAudit } from "../../../models/audit/curve-config-ric-audit.model";
import { CurveConfigRicAuditService } from "../../../services/audit/curve-config-ric-audit.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacyPaginator as MatPaginator } from "@angular/material/legacy-paginator";
import { MatSort } from "@angular/material/sort";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";

const COLUMNS = [
  "CurveAuditID",
  "AuditOperation",
  "CreatedDate",
  "CreatedOn",
  "ID",
  "RowVersion",
  "UserName",
  "ChainRic",
  "InternalCurveType",
  "Type",
  "PriceHistoryTemplate",
  "EndOfDayTemplate",
  "IntraDayTemplate",
  "IsActive",
  "CurrencyID",
  "CurrencyDestID",
  "TenorDescriptionID",
  "IssuerID",
  "CountryID",
];
@Component({
  selector: "app-audit",
  templateUrl: "./audit.component.html",
  styleUrls: ["./audit.component.scss"],
})
export class AuditComponent extends TerminateComponent implements OnInit {
  displayedColumns = COLUMNS;

  columnsToBeDisplayed = [
    "CurveAuditID",
    "CreatedOn",
    "AuditOperation",
    "UserName",
    "ChainRic",
    "Operations",
  ];
  selectAllColumnsToggle = false;
  query = "";

  dataSource: MatTableDataSource<CurveConfigRicAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private auditService: CurveConfigRicAuditService
  ) {
    super();
  }

  ngOnInit() {
    this.listAudit();
  }

  listAudit() {
    this.auditService
      .GetAudit(this.data.id)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.dataSource = new MatTableDataSource(res);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      });
  }

  restore(element: CurveConfigRicAudit) {
    this.auditService
      .Restore(this.data.id, element.CurveAuditID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
            message: NOTIFICATION_RESTORED_ELEMENT,
          } as DialogResponse);
        },
        (err) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Error,
            message: err,
          } as DialogResponse);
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
      "CurveAuditID",
      "CreatedOn",
      "AuditOperation",
      "UserName",
      "Ric",
      "Operations",
    ];
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
