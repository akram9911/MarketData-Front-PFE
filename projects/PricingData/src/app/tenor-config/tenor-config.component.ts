import { Component, OnInit, ViewChild } from "@angular/core";
import { TenorConfig } from "./models/tenorconfig.model";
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
import { ExportType } from 'mat-table-exporter';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { DEFAULT_PAGE_SIZE } from 'src/app/core/common/consts';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: "app-tenor-config",
  templateUrl: "./tenor-config.component.html",
  styleUrls: ["./tenor-config.component.scss"]
})
export class TenorConfigComponent implements OnInit {
  exportTypes = ExportType

  //Data Table Props
  listData: MatTableDataSource<TenorConfig>;
  isLoadingResults: boolean = true;
  isEmptyResults: boolean = false;
  displayedColumns: string[] = [
    "CurveTable",
    "Compounding",
    "DefaultSpread",
    "CreatedOn",
    "Operations"
  ];

  //Pagination & Sort
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  length = 0;
  pageSize = DEFAULT_PAGE_SIZE;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;

  expanded: boolean = false;

  //Enums Maps
  compoundingMap = CompoundingMap;
  curveTableMap = CurveTableMap;

  constructor(
    private _tcService: TenorConfigService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss :SidebarStateService
  ) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(false)
    this.titleService.setTitle("CDG Capital - Tenor Configuration");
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
      response => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource(response.body);
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.updateLength(response.headers);
      },
      err => {
        this.listData = new MatTableDataSource([]);
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
    return event;
  }

  /**
   * update the count of the total list (for pagination usage)
   * @param headers
   */
  private updateLength(headers: HttpHeaders) {
    if (headers.has("X-Total-Count-Found"))
      this.length = Number(headers.get("X-Total-Count-Found"));
    else
      this._tcService.Count().subscribe(data => {
        this.length = data;
      });
  }

  /**
   * Update the pagination current index
   */
  private pageIndex(): number {
    if (this.paginator.pageIndex != null) return this.paginator.pageIndex + 1;
    return 1;
  }

  applyFilter(filterValue) {
    this.listData.filter = filterValue.trim().toLowerCase();
  }

  Details(element: TenorConfig) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element,
        columns: this.displayedColumns
      },
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  Audit(element: TenorConfig) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: {
        element: element
      },
      width: "80%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
        this.showNotification("Tenor Configuration restored");
      }
    });
  }

  Edit(element: TenorConfig) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: {
        element: element,
        columns: this.displayedColumns
      },
      autoFocus: false,
      width: "40%"
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
        this.showNotification("Tenor Configuration edited");
      }
    });
  }

  Delete(element: TenorConfig) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
        element: element
      },
      autoFocus: false,
      width: "40%"
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
        this.showNotification("Tenor Configuration deleted");
      }
    });
  }

  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      data: {
        columns: this.displayedColumns
      },
      autoFocus: false,
      width: "40%"
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
        this.showNotification("Tenor Configuration added");
      } else if (result == 0) {
        this.showNotification("An error occured !");
      }
    });
  }

  //Toast
  showNotification(message) {
    this.snackBarNotification.open(message, "Ok", {
      duration: 3000
    });
  }
}
