import { Component, OnInit, ViewChild, Inject } from "@angular/core";
import { TransactionCurveSourceApiAudit } from "../../../models/audit/curve-source-api-audit.model";
import { CurveSourceApiAuditService } from "../../../services/audit/curve-source-api-audit.service";
import { DssFieldAudit } from "../../../../field-mapping/models/audit/field-mapping-audit.model";
import * as moment from "moment";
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
  displayedColumns: string[] = [];
  dataSource: MatTableDataSource<TransactionCurveSourceApiAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    private _auditService: CurveSourceApiAuditService,
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit() {
    this._auditService.GetAudit(this.data.element.ID).subscribe((res) => {
      // TODO : Needs a check, res[0] could be null
      this.displayedColumns = DssFieldAudit.describe(res[0]);
      this.displayedColumns.push("Operations");
      this.dataSource = new MatTableDataSource(res);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  Restore(element) {
    this._auditService
      .Restore(this.data.element.ID, element.DssFieldAuditID)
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
  // TODO : REmove this to the CRUD Basic Component
  isDate(e) {
    return (
      moment(e, "YYYY-MM-DDTHH:mm:ss.SSSSSSS", true).isValid() ||
      moment(e, "YYYY-MM-DDTHH:mm:ss", true).isValid()
    );
  }
}
