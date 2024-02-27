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
  DialogResponseStatus,
  DialogResponse,
} from "src/app/core/ui/models/dialog-response.model";
import { CurveConfigRicAudit } from "../../../../curve-config-ric/models/audit/curve-config-ric-audit.model";
import { EquityConfigRicAudit } from "../../../models/audit/equity-config-ric-audit.model";
import { EquityConfigRicAuditService } from "../../../services/audit/equity-config-ric-audit.service";

const COLUMNS = [
  "EquityAuditID",
  "AuditOperation",
  "CreatedDate",
  "ID",
  "RowVersion",
  "UserName",
  "CreatedOn",
  "Description",
  "Type",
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
    "EquityAuditID",
    "CreatedOn",
    "AuditOperation",
    "UserName",
    "ChainRic",
    "Operations",
  ];
  selectAllColumnsToggle = false;
  query = "";

  dataSource: MatTableDataSource<EquityConfigRicAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private auditService: EquityConfigRicAuditService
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

  restore(element: EquityConfigRicAudit) {
    this.auditService
      .Restore(this.data.id, element.EquityAuditID)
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
      "EquityAuditID",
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
