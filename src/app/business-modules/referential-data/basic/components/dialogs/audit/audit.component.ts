import { Component, OnInit, Inject, ViewChild } from "@angular/core";
import { BasicAuditServiceFactory } from "../../../services/audit/basic_audit-factory";
import { BasicAuditService } from "../../../services/audit/basic-audit.service";
import { BasicTypes } from "../../../services/basic-factory";
import { BasicModelAudit } from "../../../../common/models/basic-model.model";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacyPaginator as MatPaginator } from "@angular/material/legacy-paginator";
import { MatSort } from "@angular/material/sort";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";

@Component({
  selector: "app-audit",
  templateUrl: "./audit.component.html",
  styleUrls: ["./audit.component.scss"],
})
export class AuditComponent extends TerminateComponent implements OnInit {
  _auditService: BasicAuditService<BasicModelAudit>;
  _auditID: string;

  displayedColumns: string[] = [];
  dataSource: MatTableDataSource<BasicModelAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    private _basicAuditFactory: BasicAuditServiceFactory,
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    super();
  }

  ngOnInit() {
    this._auditService = this._basicAuditFactory.Get(this.data.type);
    this._auditID = this._basicAuditFactory.GetAuditID(this.data.type);
    this._auditService
      .GetAudit(this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        // TODO : Needs a check, res[0] could be null
        this.displayedColumns = BasicModelAudit.describe(res[0]).filter(
          (x) => x !== "DataSourceType"
        );
        this.displayedColumns.push("Operations");
        this.dataSource = new MatTableDataSource(res);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      });
  }

  Restore(element) {
    this._auditService
      .Restore(this.data.element.ID, element[this._auditID])
      .pipe(takeUntil(this._destroyed$))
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
