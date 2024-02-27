import { Component, Inject, OnInit, ViewChild } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacyPaginator as MatPaginator } from "@angular/material/legacy-paginator";
import { MatSort } from "@angular/material/sort";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import * as moment from "moment";
import { takeUntil } from "rxjs/operators";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { NOTIFICATION_RESTORED_ELEMENT } from "src/app/core/ui/helpers/notification-messages";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { ForexConfigRicAudit } from "../../../models/audit/forex-config-ric-audit.model";
import { ForexConfigRicAuditService } from "../../../services/audit/forex-config-ric-audit.service";
const COLUMNS = [
  "ForexAuditID",
  "AuditOperation",
  "CreatedDate",
  "ID",
  "RowVersion",
  "UserName",
  "CreatedOn",
  "Description",
  "Type",
  "CurrencyID",
  "CurrencyDestID",
  "TenorDescriptionID",
  "Ric",
  "PriceHistoryTemplate",
  "EndOfDayTemplate",
  "IntraDayTemplate",
  "IsActive",
  "SourceApi",
];
@Component({
  selector: "app-audit",
  templateUrl: "./audit.component.html",
  styleUrls: ["./audit.component.scss"],
})
export class AuditComponent extends TerminateComponent implements OnInit {
  displayedColumns = COLUMNS;

  columnsToBeDisplayed = [
    "ForexAuditID",
    "CreatedOn",
    "AuditOperation",
    "UserName",
    "Ric",
    "Operations",
  ];
  selectAllColumnsToggle = false;
  query = "";

  dataSource: MatTableDataSource<ForexConfigRicAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private auditService: ForexConfigRicAuditService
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

  restore(element: ForexConfigRicAudit) {
    this.auditService
      .Restore(this.data.id, element.ForexAuditID)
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
      "ForexAuditID",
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
