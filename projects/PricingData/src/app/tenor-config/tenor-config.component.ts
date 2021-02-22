import { Component, OnInit, ViewChild } from "@angular/core";
import { TenorConfig } from "./models/tenorconfig.model";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
import { TenorConfigService } from "./services/tenorconfig.service";
import { Title } from "@angular/platform-browser";
import { HttpHeaders } from "@angular/common/http";
import { DetailsComponent } from "./dialogs/details/details.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { AddComponent } from "./dialogs/add/add.component";
import { filter } from "rxjs/operators";
import { ExportType } from "mat-table-exporter";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import * as Titles from "../../../../../src/app/core/common/strings";
import { CompoundingMap } from "../common/enums/compounding.enum";
import { CurveTableMap } from "../common/enums/curve-table.enum";
import { ActivatedRoute } from "@angular/router";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { NOTIFICATION_ADDED_ELEMENT, NOTIFICATION_DELETED_ELEMENT, NOTIFICATION_EDITED_ELEMENT, NOTIFICATION_RESTORED_ELEMENT } from "src/app/core/ui/helpers/notification-messages";
import { TenorConfigAuditService } from "./services/audit/tenorconfig-audit.service";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";

@Component({
  selector: "app-tenor-config",
  templateUrl: "./tenor-config.component.html",
  styleUrls: ["./tenor-config.component.scss"],
})
export class TenorConfigComponent extends BasicCRUDComponent {
  //Enums Maps
  compoundingMap = CompoundingMap;
  curveTableMap = CurveTableMap;

  constructor(
    private _tcService: TenorConfigService,
    private _tcAuditService :TenorConfigAuditService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.tenorConfigTitle;
    this.displayedColumns = this.columns = [
      "CurveTable",
      "Compounding",
      "DefaultSpread",
      "CreatedOn",
      "Operations",
    ];
    this.SEARCH_CONTRAINT = () => {
      return false;
    };
  }

  ngOnInit() {
    super.ngOnInit();
    this.getPagedList(null);
  }

  /**
   * Get paginated result set of Tenor Configs.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    super.getPagedList(event);
    this._tcService.GetPagedList(this.pageIndex(), this.pageSize).subscribe(
      (response) => {
        this.isEmptyResults = false;
        this.listData.data = response.body;
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.updateLength(response.headers, this._tcService);
      },
      (err) => {
        this.listData.data = [];
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
    return event;
  }

  applyFilter(filterValue) {
    this.listData.filter = filterValue.trim().toLowerCase();
  }

  Details(element: TenorConfig) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element,
        columns: this.displayedColumns,
      },
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  Audit(element: TenorConfig) {
    super.Dialog(
      {
        allColumns: this.auditLabels,
        initialColumns: this.auditLabels.slice(0, 4),
        service: this._tcAuditService,
        id: element.ID,
        title: "Tenor Configuration",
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
      "80%"
    );
  }

  Edit(element: TenorConfig) {
    super.Dialog(
      {
        element: element,
        columns: this.displayedColumns,
      },
      EditComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  Delete(element: TenorConfig) {
    super.Dialog(
      {
        id: element.ID,
        service: this._tcService,
      },
      DeleteComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
          this.getPagedList(null);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  Add() {
    super.Dialog(
      {
        columns: this.displayedColumns,
      },
      AddComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }
}
