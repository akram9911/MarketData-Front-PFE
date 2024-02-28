import { Component, OnInit, ViewChild, Inject } from "@angular/core";
import { CategoryAudit } from "../../models/audit/category-audit.model";

import { CategoryAuditService } from "../../services/audit/category-audit.service";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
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
  displayedColumns: string[] = [
    "CategoryAuditId",
    "ID",
    "RowVersion",
    "CreatedOn",
    "CreatedDate",
    "AuditOperation",
    "UserName",
    "Name",
    "Code",
    "Operations",
  ];
  dataSource: MatTableDataSource<CategoryAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    private _categoryAuditService: CategoryAuditService,
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit() {
    this._categoryAuditService
      .GetAudit(this.data.element.Id)
      .subscribe((res) => {
        this.dataSource = new MatTableDataSource(res);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      });
  }

  Restore(element) {
    this._categoryAuditService
      .Restore(this.data.element.Id, element.CategoryAuditId)
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
            message: "Element restoré avec succès",
          });
        },
        (err) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Error,
            message: err,
          });
        }
      );
  }

  onNoClick() {
    this.dialogRef.close(null);
  }
}
