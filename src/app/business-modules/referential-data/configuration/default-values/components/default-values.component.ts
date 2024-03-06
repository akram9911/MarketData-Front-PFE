import { Component, OnInit, ViewChild } from "@angular/core";
import { DefaultValuesConfiguration } from "../models/defualt-value-configuration.model";
import * as Titles from "../../../common/strings";
import { DefaultValuesService } from "../services/default-values.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { EditComponent } from "./dialogs/edit/edit.component";
import { AddComponent } from "./dialogs/add/add.component";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { takeUntil } from "rxjs/operators";
import { MatDialog as MatDialog } from "@angular/material/dialog";
import { PageEvent as PageEvent } from "@angular/material/paginator";
import { MatSnackBar as MatSnackBar } from "@angular/material/snack-bar";
import { MatTableDataSource as MatTableDataSource } from "@angular/material/table";
import { ExcelService } from "src/app/core/services/excel.service";
import { ActivatedRoute } from "@angular/router";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_DELETED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
  NOTIFICATION_RESTORED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { DefaultValueAuditService } from "../services/audit/default-value-audit.service";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { CONSTS } from "src/environments/environment.consts";
import { TablesMap } from "../../../common/enums/tables.enum";
import { NavfieldsMap } from "../../../common/enums/nav-fields.enum";

@Component({
  selector: "app-default-values",
  templateUrl: "./default-values.component.html",
  styleUrls: ["./default-values.component.scss"],
})
export class DefaultValuesComponent extends PswCRUDComponent {
  tableMap = TablesMap;
  navfieldsMap = NavfieldsMap;

  /**
   *  Equity Component Constructor
   * @param _bondService
   * @param titleService
   * @param dialog
   * @param snackBarNotification
   */
  constructor(
    private _defaultService: DefaultValuesService,
    private _defaultAuditService: DefaultValueAuditService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private snackBarNotification: MatSnackBar,
    private _excelService: ExcelService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.DefaultValuesConfigurationsTitle;
    this.displayedColumns = this.columns = [
      "Tables",
      "Navfields",
      "DefaultValue",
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
   * Get paginated result set of BAM Curve.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._defaultService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._defaultService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  applySearchCriteria() {}

  Export() {
    this._defaultService.Download("Default_Values.xlsx").subscribe(
      (response) => {
        this.downloadLoading = false;
      },
      (err) => {
        this.snackBarNotification.open(err.Message);
      }
    );
    /*this._defaultService.GetAll().subscribe((res) => {
      this._excelService.exportAsExcelFile(
        res.map((x) => {
          return {
            ID: x.ID,
            Table: x.Tables,
            NavFields: x.Navfields,
            DefaultValue: x.DefaultValue,
          };
        }),
        "Default_Values"
      );
    });*/
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: DefaultValuesConfiguration) {
    super.Dialog(
      {
        project: CONSTS.REFERENTIAL_PROJECT_NAME,
        entity: "DefaultValuesConfigurationAudit",
        service: this._defaultAuditService,
        id: element.ID,
        title: this.title,
      },
      AuditComponent,
      (result) => {
        if (result) {
          switch (result.status) {
            case DialogResponseStatus.Success:
              this.ShowNotification(NOTIFICATION_RESTORED_ELEMENT);
              this.getPagedList(null);
          }
        }
      },
      "90%"
    );
  }

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: DefaultValuesConfiguration) {
    super.Dialog(
      element,
      EditComponent,
      (result) => {
        if (result) {
          switch (result.status) {
            case DialogResponseStatus.Success:
              this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
              this.getPagedList(null);
          }
        }
      },
      "40%"
    );
  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: DefaultValuesConfiguration) {
    super.Dialog(
      {
        id: element.ID,
        service: this._defaultService,
      },
      DeleteComponent,
      (result) => {
        if (result) {
          switch (result.status) {
            case DialogResponseStatus.Success:
              this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
              this.getPagedList(null);
          }
        }
      },
      "40%"
    );
  }

  /**
   * Add Dialog
   */
  Add() {
    super.Dialog(
      {},
      AddComponent,
      (result) => {
        if (result) {
          switch (result.status) {
            case DialogResponseStatus.Success:
              this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
              this.getPagedList(null);
          }
        }
      },
      "40%"
    );
  }
}
