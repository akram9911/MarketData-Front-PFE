import { Component, OnInit, ViewChild, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacyPaginator as MatPaginator } from "@angular/material/legacy-paginator";
import { MatSort } from "@angular/material/sort";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { TenorAudit } from "../../../models/tenor-audit.model";
import { TenorAuditService } from "../../../services/audit/tenor-audit.service";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";

@Component({
  selector: "app-audit",
  templateUrl: "./audit.component.html",
  styleUrls: ["./audit.component.scss"],
})
export class AuditComponent extends TerminateComponent implements OnInit {
  displayedColumns: string[] = [];

  dataSource: MatTableDataSource<TenorAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _tenorAuditService: TenorAuditService
  ) {
    super();
  }

  ngOnInit() {
    this.displayedColumns = [
      "AuditID",
      "ID",
      "RowVersion",
      "CreatedOn",
      "CreatedDate",
      "AuditOperation",
      "UserName",
      "Name",
      "Value",
      "Unit",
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

  Restore(element: TenorAudit) {
    this._tenorAuditService
      .Restore(element.ID, element.TenorAuditID)
      .subscribe((res) => {
        this.dialogRef.close(1);
      });
  }
}
