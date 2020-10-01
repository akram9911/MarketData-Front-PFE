import { Component, OnInit, ViewChild } from "@angular/core";
import { BAMCurve } from "./models/bamcurve.model";
import { BAMCurveService } from "./services/bamcurve.service";
import { Title } from "@angular/platform-browser";
import { HttpHeaders } from "@angular/common/http";
import { DetailsComponent } from "./dialogs/details/details.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { AddComponent } from "./dialogs/add/add.component";
import { GraphHelpers } from "src/app/core/graphs/graph-helpers";

import * as Titles from "../../../../../src/app/core/common/strings";
import {
  DatatableOptions,
  Column
} from "src/app/core/ui/components/cdgc-datatable/cdgc-datatable.component";
import { Observable } from "rxjs";
import { ExportType } from "mat-table-exporter";
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { BAMCurveSearchCriteria } from "./models/search/bamcurve-search-criteria.model";
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: "app-bam-curve",
  templateUrl: "./bam-curve.component.html",
  styleUrls: ["./bam-curve.component.scss"]
})
export class BamCurveComponent implements OnInit {
  title = Titles.bamCurveTitle;
  /**
   * Mat Table DataSource
   */
  listData: MatTableDataSource<BAMCurve>;
  /**
   * Spinner running boolean flag
   */
  isLoadingResults: boolean = false;
  /**
   * Empty data boolean flag
   */
  isEmptyResults: boolean = false;
  /**
   * Displayed columns in the MAT Table
   */
  displayedColumns: string[] = [
    "MaturityDate",
    "Rate",
    "TradeDate",
    "CreatedOn",
    "Operations"
  ];
  /**
   * Raw Data used in the graph
   */
  data: BAMCurve[] = [];

  searchCriteria: BAMCurveSearchCriteria;

  /**
   * Paginator view child
   */
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  /**
   * Sort view child
   */
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  length = 0;
  pageSize = DEFAULT_PAGE_SIZE;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;

  //Graph Props
  GExpanded: boolean = false;
  gradient = true;
  xAxis = true;
  yAxis = true;
  xAxisTicks = [];
  grdient = true;
  timeline = true;
  view: any[] = [1300, 300];
  colorScheme = {
    domain: ["#106d60"]
  };
  xtickformat = GraphHelpers.xTickDateFormat;

  series: any[] = [];
  rateData: any;

  expanded: boolean = true;
  /**
   * Exporter Enum --PROD ISSUE
   */
  exportTypes = ExportType;

  /**
   * Fx Forward Component constructor
   * @param _fxforwardService
   * @param titleService
   */
  constructor(
    private _bamCurveService: BAMCurveService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService
  ) {}

  ngOnInit() {
    this.searchCriteria = new BAMCurveSearchCriteria();
    this._sss.setIsNavDisabled(false);
    this.titleService.setTitle("CDG Capital - " + Titles.bamCurveTitle);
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
    this._bamCurveService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .subscribe(
        response => {
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource(response.body);
          this.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers);
          this.generateGraphData();
        },
        err => {
          this.listData = new MatTableDataSource([]);
          this.data = [];
          this.generateGraphData();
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
    if (headers.has("X-Total-Count-Found")) {
      this.length = Number(headers.get("X-Total-Count-Found"));
    } else {
      this._bamCurveService.Count().subscribe(data => {
        this.length = data;
      });
    }
  }

  /**
   * Update the pagination current index
   */
  private pageIndex(): number {
    if (this.paginator.pageIndex != null) {
      return this.paginator.pageIndex + 1;
    }
    return 1;
  }

  /**
   * Toggle the collapsible container of the graph
   */
  ToggleGraph() {
    this.GExpanded = !this.GExpanded;
  }

  /**
   * Generate graph series from the result data
   */
  generateGraphData() {
    this.rateData = [];
    this.series = [];
    this.xAxisTicks = GraphHelpers.generateXAxisTicks(
      this.data,
      10,
      "MaturityDate"
    );
    if (this.data.length > 0) {
      this.data.sort((a, b) => (a.MaturityDate > b.MaturityDate ? 1 : -1));
      this.data.forEach(element => {
        this.rateData.push({
          name: new Date(element.MaturityDate.toString()).getTime(),
          value: element.Rate,
          data: element
        });
      });
      this.series = [
        {
          name: "Rate",
          series: this.rateData
        }
      ];
    }
  }

  /**
   * Graph tick click event.
   */
  onSelect(ev) {
    this.Details(ev.data);
  }

  /**
   * Mat Table Filter method. filterValue have two possible types string or Date.
   * in the case of date type the filter method calls searchTradeDateChange
   */
  Search(event?: PageEvent) {
    if (event != null) this.pageSize = event.pageSize;
    this._bamCurveService
      .Search(
        this.searchCriteria.tradeDateStart,
        this.searchCriteria.tradeDateEnd || this.searchCriteria.tradeDateStart,
        this.pageIndex(),
        this.pageSize
      )
      .subscribe(
        res => {
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource(res);
          this.data = res;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.length = res.length;
          this.generateGraphData();
        },
        err => {
          this.listData = new MatTableDataSource([]);
          this.data = [];
          this.generateGraphData();
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
      return event
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: BAMCurve) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element,
        columns: this.displayedColumns
      },
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.Search(null);
      }
    });
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: BAMCurve) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: {
        element: element
      },
      width: "80%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.Search(null);
        this.showNotification("BAM Curve restored");
      }
    });
  }

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: BAMCurve) {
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
        this.Search(null);
        this.showNotification("BAM Curve edited");
      }
    });
  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: BAMCurve) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
        element: element
      },
      autoFocus: false,
      width: "40%"
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.Search(null);
        this.showNotification("BAM Curve deleted");
      }
    });
  }

  /**
   * Add Dialog
   */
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
        this.Search(null);
        this.showNotification("BAM Curve added");
      } else if (result == 0) {
        this.showNotification("An error occured !");
      }
    });
  }

  /**
   * Show toast alert
   * @param message
   */
  showNotification(message) {
    this.snackBarNotification.open(message, "Ok", {
      duration: 3000
    });
  }
}
