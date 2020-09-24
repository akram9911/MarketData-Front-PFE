import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MatDialogRef, MatPaginator, MatSort, MatTableDataSource, MAT_DIALOG_DATA } from '@angular/material';
import { DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { VersionAudit } from '../../models/audit/version-audit.model';
import { VersionAuditService } from '../../service/audit/version-audit.service';

@Component({
  selector: 'app-audit',
  templateUrl: './audit.component.html',
  styleUrls: ['./audit.component.scss']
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
  dataSource: MatTableDataSource<VersionAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    private _categoryAuditService: VersionAuditService,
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
