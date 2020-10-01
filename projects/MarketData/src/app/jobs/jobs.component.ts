import { Component, OnInit, ViewChild } from "@angular/core";
import { ExportType } from "mat-table-exporter";
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { Title } from "@angular/platform-browser";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { HttpHeaders } from "@angular/common/http";
import { MarketDataJobHistory } from "./models/market-data-job-history.model";
import { MarketDataJobsHistoryService } from "./services/market-data-jobs-history.service";
import { MarketDataJobsService } from './services/market-data-jobs.service';
import { MarketDataJob } from './models/market-data-job.model';
import { DetailsComponent } from './dialogs/details/details.component';
import { HistoryComponent } from './dialogs/history/history.component';
import { MarketDataManualQuery } from './services/models/market-data-manual-query.model';
import { RescheduleComponent } from './dialogs/reschedule/reschedule.component';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: "app-jobs",
  templateUrl: "./jobs.component.html",
  styleUrls: ["./jobs.component.scss"]
})
export class JobsComponent implements OnInit {
  title = "Market Data Jobs";
  /**
   * Mat Table DataSource
   */
  listData: MatTableDataSource<MarketDataJob>;
  /**
   * Spinner running boolean flag
   */
  isLoadingResults: boolean = true;
  /**
   * Empty data boolean flag
   */
  isEmptyResults: boolean = false;
  /**
   * Displayed columns in the MAT Table
   */
  displayedColumns: string[] = [
    "Name",
    "DueTime",
    "IsScheduled",
    "IsSingleRecurrence",
    "FirstExecution",
    "Period",
    "Operations"
  ];

  /**
   * Paginator view child
   */
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  /**
   * Sort view child
   */
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  length = 0;
  pageSize = 100;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;

  /**
   * Exporter Enum --PROD ISSUE
   */
  exportTypes = ExportType;

  errors

  constructor(
    private _jobService: MarketDataJobsService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService
  ) {}

  ngOnInit() {
    this.titleService.setTitle("CDG Capital - " + this.title);
    this.getAll();
    this._sss.setIsNavDisabled(false);
  }

  /**
   * Get paginated result set of BAM Curve.
   * @param event
   */
  getAll() {
    this.isLoadingResults = true;

    this._jobService.GetAll().subscribe(
      response => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource(response);
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
      },
      err => {
        this.listData = new MatTableDataSource([]);
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
  }


  Details(element : MarketDataJob){
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element,
      },
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  History(element : MarketDataJob){
    const dialogRef = this.dialog.open(HistoryComponent, {
      data: {
        element: element,
      },
      width: "80%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  RunManually(element : MarketDataJob){
    let query = new MarketDataManualQuery()
    query.jobName = element.EndUserFriendlyName
    query.isImmediate = true
    query.executionDateTime = new Date()
    this._jobService.RunManually(query).subscribe(res => {
      this.getAll()
      setTimeout(() => (this.getAll()),60000);
    },err => {
      this.errors = err
    })
  }

  Reschedule(element : MarketDataJob){
    const dialogRef = this.dialog.open(RescheduleComponent, {
      data: {
        element: element,
      },
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getAll();
      }
    });
  }


}
