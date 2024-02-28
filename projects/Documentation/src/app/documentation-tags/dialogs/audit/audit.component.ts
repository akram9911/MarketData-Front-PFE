import { Component, OnInit, ViewChild, Inject } from "@angular/core";
import { TagAudit } from "../../models/audit/tag-audit.model";
import { TagAuditService } from "../../service/audit/tag-audit.service";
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
    "Operations",
  ];
  dataSource: MatTableDataSource<TagAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    private _tagAuditService: TagAuditService,
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit() {
    this._tagAuditService.GetAudit(this.data.element.Id).subscribe((res) => {
      this.dataSource = new MatTableDataSource(res);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  Restore(element) {
    this._tagAuditService
      .Restore(this.data.element.Id, element.TagAuditId)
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
