import { Component, OnInit, Inject, ViewChild } from "@angular/core";
import { FxForwardAuditService } from "../../../services/audit/fxforwardaudit.service";
import { MatTableDataSource } from "@angular/material/table";
import { FXForwardAudit } from "../../../models/fxforward-audit.model";
import { CurrencyMap } from "../../../../components/common/enums/currency.enum";
import { MatPaginator } from "@angular/material/paginator";
import { MatSort } from "@angular/material/sort";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

@Component({
  selector: "app-audit",
  templateUrl: "./audit.component.html",
  styleUrls: ["./audit.component.scss"],
})
export class AuditComponent implements OnInit {
  currenciesMap = CurrencyMap;
  displayedColumns: string[] = [];

  dataSource: MatTableDataSource<any>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _ffaservice: FxForwardAuditService
  ) {}

  ngOnInit() {
    this.displayedColumns = [
      "AuditID",
      "ID",
      "RowVersion",
      "CreatedOn",
      "CreatedDate",
      "AuditOperation",
      "UserName",
      "TradeDate",
      "MaturityDate",
      "Rate",
      "Operations",
    ];
    this.listAudit();
  }

  listAudit() {
    this._ffaservice.GetAudit(this.data.element.ID).subscribe((data) => {
      this.dataSource = new MatTableDataSource(data);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  Restore(element: FXForwardAudit) {
    this._ffaservice
      .Restore(element.ID, element.FXForwardAuditID)
      .subscribe((res) => {
        this.dialogRef.close(1);
      });
  }
}
