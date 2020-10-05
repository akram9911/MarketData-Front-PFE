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
import { CompoundingMap } from "src/app/core/models/enums/compounding.enum";
import { CurveTableMap } from "src/app/core/models/enums/curve-table.enum";
import { TenorConfigService } from "./services/tenorconfig.service";
import { Title } from "@angular/platform-browser";
import { HttpHeaders } from "@angular/common/http";
import { DetailsComponent } from "./dialogs/details/details.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { AddComponent } from "./dialogs/add/add.component";
import { filter } from "rxjs/operators";
import { ExportType } from "mat-table-exporter";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import * as Titles from "../../../../../src/app/core/common/strings";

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
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService
  ) {
    super(dialog, _sss, titleService, snackBarNotification);
    this.title = Titles.tenorConfigTitle;
    this.displayedColumns = [
      "CurveTable",
      "Compounding",
      "DefaultSpread",
      "CreatedOn",
      "Operations",
    ];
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
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }

    this._tcService.GetPagedList(this.pageIndex(), this.pageSize).subscribe(
      (response) => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource(response.body);
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.updateLength(response.headers, this._tcService);
      },
      (err) => {
        this.listData = new MatTableDataSource([]);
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
    const dialogRef = this.dialog.open(AuditComponent, {
      data: {
        element: element,
      },
      width: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
        this.ShowNotification("Tenor Configuration restored");
      }
    });
  }

  Edit(element: TenorConfig) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: {
        element: element,
        columns: this.displayedColumns,
      },
      autoFocus: false,
      width: "40%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
        this.ShowNotification("Tenor Configuration edited");
      }
    });
  }

  Delete(element: TenorConfig) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
        element: element,
      },
      autoFocus: false,
      width: "40%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
        this.ShowNotification("Tenor Configuration deleted");
      }
    });
  }

  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      data: {
        columns: this.displayedColumns,
      },
      autoFocus: false,
      width: "40%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
        this.ShowNotification("Tenor Configuration added");
      } else if (result == 0) {
        this.ShowNotification("An error occured !");
      }
    });
  }


}
