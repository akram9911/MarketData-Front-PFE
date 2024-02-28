import { Component, OnInit, ViewChild, Inject } from "@angular/core";
import { HolidayRuleAudit } from "../../../models/audit/holiday-rule-audit.model";
import { HolidayRuleAuditService } from "../../../services/audit/holiday-rule-audit.service";
import * as moment from "moment";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacyPaginator as MatPaginator } from "@angular/material/legacy-paginator";
import { MatSort } from "@angular/material/sort";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";

@Component({
  selector: "app-audit",
  templateUrl: "./audit.component.html",
  styleUrls: ["./audit.component.scss"],
})
export class AuditComponent implements OnInit {
  columnsToBeDisplayed = [
    "HolidaysRuleAuditID",
    "RowVersion",
    "ID",
    "CreatedDate",
    "AuditOperation",
    "UserName",
    "CreatedOn",
    "StartDate",
    "EndDate",
    "HolidayRecurrence",
    "Description",
    "CalendarID",
    "Operations",
  ];
  dataSource: MatTableDataSource<HolidayRuleAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _holidayRuleAuditService: HolidayRuleAuditService
  ) {}

  ngOnInit() {
    this.listAudit();
  }

  listAudit() {
    this._holidayRuleAuditService.GetAudit(this.data.ID).subscribe(
      (res) => {
        this.dataSource = new MatTableDataSource(res);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      (err) => {
        this.dataSource = new MatTableDataSource([]);
      }
    );
  }

  Restore(element: HolidayRuleAudit) {
    this._holidayRuleAuditService
      .Restore(this.data.ID, element.HolidaysRuleAuditID)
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
}
