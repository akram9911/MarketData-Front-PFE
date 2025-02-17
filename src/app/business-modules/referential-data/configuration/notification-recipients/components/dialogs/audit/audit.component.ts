import { Component, OnInit, Inject, ViewChild } from "@angular/core";
import * as moment from "moment";
import { MatDialogRef as MatDialogRef, MAT_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/dialog";
import { MatPaginator as MatPaginator } from "@angular/material/paginator";
import { MatSort } from "@angular/material/sort";
import { MatTableDataSource as MatTableDataSource } from "@angular/material/table";
import { NotificationRecipientAudit } from "../../../models/audit/notification-recipient-audit.model";
import { NotificationRecipientAuditService } from "../../../services/audit/notification-recipient-audit.service";

@Component({
  selector: "app-audit",
  templateUrl: "./audit.component.html",
  styleUrls: ["./audit.component.scss"],
})
export class AuditComponent implements OnInit {
  columnsToBeDisplayed = [
    "NotificationRecipientAuditID",
    "RowVersion",
    "ID",
    "CreatedDate",
    "AuditOperation",
    "UserName",
    "CreatedOn",
    "Email",
  ];
  dataSource: MatTableDataSource<NotificationRecipientAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _notificationRecipientAuditService: NotificationRecipientAuditService
  ) {}

  ngOnInit() {
    this.listAudit();
  }

  displayedColumns() {
    const arr = Object.assign([], this.columnsToBeDisplayed);
    arr.push("Operations");
    return arr;
  }

  listAudit() {
    this._notificationRecipientAuditService.GetAudit(this.data.ID).subscribe((res) => {
      this.dataSource = new MatTableDataSource(res);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  Restore(element: NotificationRecipientAudit) {
    this._notificationRecipientAuditService
      .Restore(this.data.ID, element.NotificationRecipientAuditID)
      .subscribe(
        (res) => {
          this.dialogRef.close(1);
        },
        (err) => {
          this.dialogRef.close(-1);
        }
      );
  }

  // TODO : REmove this to the CRUD Basic Component
  isDate(e) {
    return (
      moment(e, "YYYY-MM-DDTHH:mm:ss.SSSSSSS", true).isValid() ||
      moment(e, "YYYY-MM-DDTHH:mm:ss", true).isValid()
    );
  }

  COLUMNS: string[] = [
    "NotificationRecipientAuditID",
    "RowVersion",
    "ID",
    "CreatedDate",
    "AuditOperation",
    "UserName",
    "CreatedOn",
    "Name",
    "Email",
  ];
}
