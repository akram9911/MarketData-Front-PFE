import { Component, Inject, OnInit, ViewChild } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacyPaginator as MatPaginator } from "@angular/material/legacy-paginator";
import { MatSort } from "@angular/material/sort";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { DocumentAudit } from "../../models/audit/document-audit.model";
import { DocumentAuditService } from "../../services/audit/document-audit.service";

@Component({
  selector: "app-audit",
  templateUrl: "./audit.component.html",
  styleUrls: ["./audit.component.scss"],
})
export class AuditComponent implements OnInit {
  displayedColumns: string[] = [
    "DocumentAuditId",
    "ID",
    "RowVersion",
    "CreatedOn",
    "CreatedDate",
    "AuditOperation",
    "UserName",
    "Title",
    "Content",
    "Operations",
  ];
  dataSource: MatTableDataSource<DocumentAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    private _documentAuditService: DocumentAuditService,
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this._documentAuditService
      .GetAudit(this.data.element.Id)
      .subscribe((res) => {
        this.dataSource = new MatTableDataSource(res);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      });
  }

  Restore(element) {
    this._documentAuditService
      .Restore(this.data.element.Id, element.VersionAuditId)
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
