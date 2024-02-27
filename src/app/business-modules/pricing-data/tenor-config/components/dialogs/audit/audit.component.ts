import { Component, OnInit, ViewChild, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacyPaginator as MatPaginator } from "@angular/material/legacy-paginator";
import { MatSort } from "@angular/material/sort";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { TenorConfigAudit } from "../../../models/tenorconfig-audit.model";
import { TenorConfigAuditService } from "../../../services/audit/tenorconfig-audit.service";

@Component({
  selector: "app-audit",
  templateUrl: "./audit.component.html",
  styleUrls: ["./audit.component.scss"],
})
export class AuditComponent implements OnInit {
  displayedColumns: string[] = [];

  dataSource: MatTableDataSource<TenorConfigAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _tenorAuditService: TenorConfigAuditService
  ) {}

  ngOnInit() {
    this.displayedColumns = [
      "RowVersion",
      "CreatedDate",
      "AuditOperation",
      "UserName",
      "Compounding",
      "CurveTable",
      "DefaultSpread",
      "Operations",
    ];
    this.listAudit();
  }

  listAudit() {
    this._tenorAuditService.GetAudit(this.data.element.ID).subscribe((data) => {
      this.dataSource = new MatTableDataSource(data);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  Restore(element: TenorConfigAudit) {
    this._tenorAuditService
      .Restore(element.ID, element.TenorConfigAuditID)
      .subscribe((res) => {
        this.dialogRef.close(1);
      });
  }
}
