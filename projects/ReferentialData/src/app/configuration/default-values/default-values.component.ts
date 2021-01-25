import { Component, OnInit, ViewChild } from "@angular/core";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
import { DefaultValuesConfiguration } from "./models/defualt-value-configuration.model";
import * as Titles from "src/app/core/common/strings";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { ExportType } from "mat-table-exporter";
import { DefaultValuesService } from "./services/default-values.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { HttpHeaders } from "@angular/common/http";
import { TablesMap } from "projects/ReferentialData/src/app/common/enums/tables.enum";
import { NavfieldsMap } from "projects/ReferentialData/src/app/common/enums/nav-fields.enum";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { AddComponent } from "./dialogs/add/add.component";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { takeUntil } from "rxjs/operators";
import { ExcelService } from "src/app/core/services/excel.service";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-default-values",
  templateUrl: "./default-values.component.html",
  styleUrls: ["./default-values.component.scss"],
})
export class DefaultValuesComponent extends BasicCRUDComponent {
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
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private snackBarNotification: MatSnackBar,
    private _excelService: ExcelService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.DefaultValuesConfigurationsTitle;
    this.displayedColumns = this.columns = ["Tables", "Navfields", "DefaultValue", "Operations"];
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
    this._defaultService.GetAll().subscribe((res) => {
      this._excelService.exportAsExcelFile(
        res.map((x) => {
          return {
            ID: x.ID,
            Table: x.Tables,
            NavFields: x.Navfields,
            DefaultValue : x.DefaultValue
          };
        }),
        'Default_Values'
      );
    });
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: DefaultValuesConfiguration) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: element,
      width: "80%",
      height : "80%"
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: DefaultValuesConfiguration) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: element,
      width: "40%",
      height : "80%"
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: DefaultValuesConfiguration) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: element,
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  /**
   * Add Dialog
   */
  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }
}
