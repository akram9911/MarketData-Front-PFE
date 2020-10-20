import { Component, OnInit, ViewChild } from "@angular/core";
import { BAMCurve } from "./models/bamcurve.model";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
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
  Column,
} from "src/app/core/ui/components/cdgc-datatable/cdgc-datatable.component";
import { Observable } from "rxjs";
import { ExportType } from "mat-table-exporter";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { BAMCurveSearchCriteria } from "./models/search/bamcurve-search-criteria.model";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";

@Component({
  selector: "app-bam-curve",
  templateUrl: "./bam-curve.component.html",
  styleUrls: ["./bam-curve.component.scss"],
})
export class BamCurveComponent extends BasicCRUDComponent {
  /**
   * Raw Data used in the graph
   */
  data: BAMCurve[] = [];

  searchCriteria: BAMCurveSearchCriteria;

  //Graph Props
  gradient = true;
  xAxis = true;
  yAxis = true;
  xAxisTicks = [];
  grdient = true;
  timeline = true;
  view: any[] = [1300, 300];
  colorScheme = {
    domain: ["#106d60"],
  };
  xtickformat = GraphHelpers.xTickDateFormat;

  series: any[] = [];
  rateData: any;

  advancedSearch : boolean = false

  /**
   * Bam Forward Component constructor*
   */
  constructor(
    private _bamCurveService: BAMCurveService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private snackBarNotification: MatSnackBar
  ) {
    super(dialog, _sss, titleService, snackBarNotification);
    this.title = Titles.bamCurveTitle;
    this.displayedColumns = this.columns = [
      "MaturityDate",
      "Rate",
      "TradeDate",
      "CreatedOn",
      "Operations",
    ];
    this.searchCriteria = new BAMCurveSearchCriteria();
    this.expanded = true;

  }

  ngOnInit() {
    super.ngOnInit();
    this.getPagedList(null);
  }

  refresh(event? : PageEvent){
    if(this.searchCriteria.tradeDateEnd != null ||this.searchCriteria.tradeDateStart != null){
      this.Search(event);
    }else{
      this.getPagedList(event);
    }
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
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._bamCurveService);
          this.generateGraphData();
        },
        (err) => {
          this.listData.data = [];
          this.data = [];
          this.generateGraphData();
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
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
      this.data.forEach((element) => {
        this.rateData.push({
          name: new Date(element.MaturityDate.toString()).getTime(),
          value: element.Rate,
          data: element,
        });
      });
      this.series = [
        {
          name: "Rate",
          series: this.rateData,
        },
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
        (res) => {
          this.isEmptyResults = false;
          this.listData.data = res.body;
          this.data = res.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(res.headers, this._bamCurveService);
          this.generateGraphData();
        },
        (err) => {
          this.listData.data = [];
          this.data = [];
          this.generateGraphData();
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: BAMCurve) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element,
        columns: this.displayedColumns,
      },
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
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
        element: element,
      },
      width: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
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
        columns: this.displayedColumns,
      },
      autoFocus: false,
      width: "40%",
    });
    dialogRef.afterClosed().subscribe((result) => {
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
        element: element,
      },
      autoFocus: false,
      width: "40%",
    });
    dialogRef.afterClosed().subscribe((result) => {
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
        columns: this.displayedColumns,
      },
      autoFocus: false,
      width: "40%",
    });
    dialogRef.afterClosed().subscribe((result) => {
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
      duration: 3000,
    });
  }
}
