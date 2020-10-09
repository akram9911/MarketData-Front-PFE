import { Component, OnInit, ViewChild, Inject } from "@angular/core";
import { EmergencyLevelAudit } from "../../models/emergencylevel-audit.model";
import { EmergencyLevelAuditService } from "../../services/audit/emergency-level-audit.service";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  MatDialogRef,
  MAT_DIALOG_DATA
} from "@angular/material";

@Component({
  selector: "app-audit",
  templateUrl: "./audit.component.html",
  styleUrls: ["./audit.component.scss"]
})
export class AuditComponent implements OnInit {
  displayedColumns: string[] = [];

  dataSource: MatTableDataSource<EmergencyLevelAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _elAuditService: EmergencyLevelAuditService
  ) {}

  ngOnInit() {
    this.displayedColumns =  [
      "AuditID",
      "ID",
      "RowVersion",
      "CreatedOn",
      "CreatedDate",
      "AuditOperation",
      "UserName",
      "Name",
      "Operations"
    ];
    this.listAudit();
  }

  listAudit() {
    this._elAuditService.GetAudit(this.data.element.ID).subscribe(data => {
      this.dataSource = new MatTableDataSource(data);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  Restore(element: EmergencyLevelAudit) {
    this._elAuditService
      .Restore(element.ID, element.EmergencyLevelAuditID)
      .subscribe(res => {
        this.dialogRef.close(1);
      });
  }
}
