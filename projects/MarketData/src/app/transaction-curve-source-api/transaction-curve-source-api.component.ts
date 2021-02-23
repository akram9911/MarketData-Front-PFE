import { Component, OnInit, ViewChild } from "@angular/core";
import { TransactionCurveSourceApi } from "./models/curve-source-api.model";
import { CruveSourceApiService } from "./services/cruve-source-api.service";
import { AddComponent } from "./dialogs/add/add.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
import { ExportType } from "mat-table-exporter";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { HttpHeaders } from "@angular/common/http";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { ActivatedRoute } from "@angular/router";
import { CurveSourceApiAuditService } from "./services/audit/curve-source-api-audit.service";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_DELETED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
  NOTIFICATION_RESTORED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";

@Component({
  selector: "app-transaction-curve-source-api",
  templateUrl: "./transaction-curve-source-api.component.html",
  styleUrls: ["./transaction-curve-source-api.component.scss"],
})
export class TransactionCurveSourceApiComponent extends BasicCRUDComponent {
  constructor(
    private _curveSourceService: CruveSourceApiService,
    private _curveSourceAuditService: CurveSourceApiAuditService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private snackBarNotification: MatSnackBar,
    private titleService: Title,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Transaction Curve Source API";
    this.displayedColumns = this.columns = ["Type", "SourceApi", "Operations"];
  }

  ngOnInit() {
    super.ngOnInit();
    this.getPagedList(null);
  }

  /**
   * Get paginated result set of BAM Curve.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._curveSourceService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._curveSourceService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  Add() {
    super.Dialog(
      {},
      AddComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
          this.getPagedList(null);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  Delete(element: TransactionCurveSourceApi) {
    super.Dialog(
      {
        id: element.ID,
        service: this._curveSourceService,
      },
      DeleteComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  Edit(element: TransactionCurveSourceApi) {
    super.Dialog(
      {
        element: element,
      },
      EditComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  Audit(element: TransactionCurveSourceApi) {
    super.Dialog(
      {
        allColumns: this.auditLabels,
        initialColumns: this.auditLabels.slice(0, 4),
        service: this._curveSourceAuditService,
        id: element.ID,
        title: "Transaction Curve Source API",
      },
      AuditComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_RESTORED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "90%"
    );
  }
}
