import { Component, Inject, OnInit, ViewChild } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacyPaginator as MatPaginator } from "@angular/material/legacy-paginator";
import { MatSort } from "@angular/material/sort";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import * as moment from "moment";
import { takeUntil } from "rxjs/operators";
import { AuditLabelService } from "src/app/core/resolvers/audit-resolver.resolver";
import {
  DialogResponse,
  DialogResponseStatus,
} from "../../../models/dialog-response.model";
import { TerminateComponent } from "../../terminate/terminate.component";
@Component({
  selector: "app-audit",
  templateUrl: "./audit.component.html",
  styleUrls: ["./audit.component.scss"],
})
export class AuditComponent extends TerminateComponent {
  /*
    data props :
    - allColumns (string[])
    - intialColumns (string[])
    - service (object)
    - id (number)
    - auditId (string)
    - title (string)
  */
  displayedColumns;
  columnsToBeDisplayed;
  auditId;

  selectAllColumnsToggle = false;
  query = "";

  dataSource: MatTableDataSource<any>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;


  auditLabels= []
  constructor(
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private auditLabelService: AuditLabelService,
  ) {
    super();

  }

  ngOnInit() {
    this.listAudit();
    this.getAuditLabels()

  }

  getAuditLabels() {
    this.auditLabelService.GetAll(this.data.project, this.data.entity).subscribe(res => {
      this.auditLabels = res;
      const champId:string=this.data.entity+"ID";
      this.displayedColumns = this.auditLabels;
      this.auditId = (this.auditLabels as string[]).find((x) => {
        return x.indexOf(champId) !== -1;
      });
      this.columnsToBeDisplayed = this.auditLabels.splice(0,6);
      this.displayedColumns.push("Operations");
      this.columnsToBeDisplayed.push("Operations");
    }, err => {
      this.auditLabels = []
    })
  }

  readColumn(obj, path: string) {
    const parts = path.split(".");
    if (parts.length > 1) {
      return obj[parts[0]][parts[1]];
    }
    return obj[path];
  }

  listAudit() {
    this.data.service
      .GetAudit(this.data.id)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.dataSource = new MatTableDataSource(res);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      });
  }

  restore(element) {
    console.log(this.auditId);
    console.log(element);
    this.data.service
      .Restore(this.data.id, element[this.auditId])
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
          } as DialogResponse);
        },
        (err) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Error,
            message: err,
          } as DialogResponse);
        }
      );
  }

  isDate(e) {
    return (
      moment(e, "YYYY-MM-DDTHH:mm:ss.SSSSSSS", true).isValid() ||
      moment(e, "YYYY-MM-DDTHH:mm:ss", true).isValid()
    );
  }

  toggleAll() {
    this.selectAllColumnsToggle = !this.selectAllColumnsToggle;
    if (this.selectAllColumnsToggle) {
      this.columnsToBeDisplayed = this.displayedColumns;
      return;
    }
    this.columnsToBeDisplayed = this.data.initialColumns;
  }

  onNoClick(): void {
    this.dialogRef.close({
      status: DialogResponseStatus.Cancel,
    } as DialogResponse);
  }
}
