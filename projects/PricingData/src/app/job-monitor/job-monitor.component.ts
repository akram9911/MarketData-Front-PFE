import { Component, OnInit, ViewChild } from "@angular/core";
import { JobService } from "./services/job.service";
import { Title } from "@angular/platform-browser";
import * as moment from "moment";
import { HistoryComponent } from "./dialogs/history/history.component";
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { PricingDataJob } from "./models/job.model";
import { RescheduleComponent } from "./dialogs/reschedule/reschedule.component";
import { DetailsComponent } from './dialogs/details/details.component';
import { PricingDataManualQuery } from './services/models/pricing-data-manual-query.model';
import { MatDialog } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: "app-job-monitor",
  templateUrl: "./job-monitor.component.html",
  styleUrls: ["./job-monitor.component.scss"]
})
export class JobMonitorComponent implements OnInit {
  //Data Table Props
  listData: MatTableDataSource<PricingDataJob>;
  isLoadingResults: boolean = true;
  isEmptyResults: boolean = false;
  displayedColumns: string[] = [
    "EndUserFriendlyName",
    "LastRunDate",
    "IsRunning",
    "IsScheduled",
    "Operations"
  ];
  errors

  // Sort
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    private _jobService: JobService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService
  ) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(false);
    this.titleService.setTitle("CDG Capital - BAM Curve");
    this.getPagedList(null);
  }

  /**
   * Get paginated result set of BAM Curve.
   * @param event
   */
  getPagedList(event?: PageEvent) {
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
    return event;
  }

  History(element: PricingDataJob) {
    const dialogRef = this.dialog.open(HistoryComponent, {
      data: {
        element: element
      },
      width: "80%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  RunManually(element: PricingDataJob) {
    let query = new PricingDataManualQuery()
    query.jobName = element.EndUserFriendlyName
    query.isImmediate = true
    query.executionDateTime = new Date()
    this._jobService.RunManually(query).subscribe(res => {
      this.getPagedList(null)
      setTimeout(() => ( this.getPagedList(null) ),60000);
    },err => {
      this.errors = err
    })
  }

  Reschedule(element: PricingDataJob) {
    const dialogRef = this.dialog.open(RescheduleComponent, {
      data: {
        element: element
      },
      width: "60%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  Details(element: PricingDataJob) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element
      },
      width: "60%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }
}
