import { Component, OnInit, Inject, ViewChild } from "@angular/core";
import * as moment from "moment";
import { RequiredFieldsAuditService } from "../../../services/audit/required-fields-audit.service";
import { RequiredFieldsAudit } from "../../../models/audit/required-fields-audit.model";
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
    "CaRequiredFieldAuditID",
    "RowVersion",
    "ID",
    "CreatedDate",
    "AuditOperation",
    "UserName",
    "CreatedOn",
    "SwiftCodeID",
  ];
  dataSource: MatTableDataSource<RequiredFieldsAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _requiredFieldsAuditService: RequiredFieldsAuditService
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
    this._requiredFieldsAuditService.GetAudit(this.data.ID).subscribe((res) => {
      this.dataSource = new MatTableDataSource(res);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  Restore(element: RequiredFieldsAudit) {
    this._requiredFieldsAuditService
      .Restore(this.data.ID, element.CaRequiredFieldAuditID)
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
    "CaRequiredFieldAuditID",
    "RowVersion",
    "ID",
    "CreatedDate",
    "AuditOperation",
    "UserName",
    "CreatedOn",
    "SwiftCodeID",
    "NewIsin",
    "ParityIn",
    "ParityOut",
    "Price",
    "ExDate",
    "LastTradingDate",
    "OptionPeriodStart",
    "OptionPeriodEnd",
    "OldName",
    "NewName",
  ];
}
