import { Component, OnInit, ViewChild } from '@angular/core';
import { DealsJob } from './models/deals-job.model';
import { ExportType } from 'mat-table-exporter';
import { DealsJobService } from './services/deals-job.service';
import { Title } from '@angular/platform-browser';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { HistoryComponent } from './dialogs/history/history.component';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-jobs',
  templateUrl: './jobs.component.html',
  styleUrls: ['./jobs.component.scss']
})
export class JobsComponent implements OnInit {

  title = "Deals Jobs";
  /**
   * Mat Table DataSource
   */
  listData: MatTableDataSource<DealsJob>;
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
    "StartDate",
    "EndDate",
    "PeriodMinutes",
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
    private _jobService: DealsJobService,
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

    this._jobService.GetPagedList(1,10).subscribe(
      response => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource(response.body);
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


  Details(element : DealsJob){
    /* const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element,
      },
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getAll();
      }
    }); */
  }

  History(element : DealsJob){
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

  RunManually(element : DealsJob){
   /*  let query = new MarketDataManualQuery()
    query.jobName = element.EndUserFriendlyName
    query.isImmediate = true
    query.executionDateTime = new Date()
    this._jobService.RunManually(query).subscribe(res => {
      this.getAll()
      setTimeout(() => (this.getAll()),60000);
    },err => {
      this.errors = err
    }) */
  }

  Reschedule(element : DealsJob){
    /* const dialogRef = this.dialog.open(RescheduleComponent, {
      data: {
        element: element,
      },
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getAll();
      }
    }); */
  }


}
