import { Component, OnInit, ViewChild } from "@angular/core";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { Title } from "@angular/platform-browser";
import { MarketDataJobHistory } from "../models/market-data-job-history.model";
import { MarketDataJobsHistoryService } from "../services/market-data-jobs-history.service";
import { MarketDataJobsService } from "../services/market-data-jobs.service";
import { MarketDataJob } from "../models/market-data-job.model";
import { DetailsComponent } from "./dialogs/details/details.component";
import { HistoryComponent } from "./dialogs/history/history.component";
import { MarketDataManualQuery } from "../models/market-data-manual-query.model";
import { RescheduleComponent } from "./dialogs/reschedule/reschedule.component";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { MarketDataJobHistorySearchCriteria } from "../models/market-data-job-history-criteria.model";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-jobs",
  templateUrl: "./jobs.component.html",
  styleUrls: ["./jobs.component.scss"],
})
export class JobsComponent extends PswCRUDComponent {
  errors;

  constructor(
    private _jobService: MarketDataJobsService,
    private _jobHistoryService: MarketDataJobsHistoryService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private snackBarNotification: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Market Data Jobs Management";
    this.displayedColumns = this.columns = [
      "Name",
      "DueTime",
      "IsScheduled",
      "IsSingleRecurrence",
      "FirstExecution",
      "Period",
      "Operations",
    ];
  }

  ngOnInit() {
    super.ngOnInit();
    this.getAll();
    this.getKpis();
  }

  /**
   * Get paginated result set of BAM Curve.
   * @param event
   */
  getAll() {
    this.isLoadingResults = true;
    this._jobService.GetAll().subscribe(
      (response) => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource(response);
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
      },
      (err) => {
        this.listData.data = [];
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
  }

  failedJobs: MarketDataJobHistory[] = [];
  successfulJobs: MarketDataJobHistory[] = [];
  getKpis() {
    const criteria = new MarketDataJobHistorySearchCriteria();
    criteria.pageSize = 99999999;
    criteria.pageNo = 1;
    criteria.isExceptionOccured = true;
    criteria.extractionTemplate = null;
    this._jobHistoryService.Search(criteria).subscribe((res) => {
      this.failedJobs = res;
    });
    criteria.isExceptionOccured = false;
    this._jobHistoryService.Search(criteria).subscribe((res) => {
      this.successfulJobs = res;
    });
  }

  Details(element: MarketDataJob) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element,
      },
      width: "40%",
      maxHeight : '80%'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  History(element: MarketDataJob) {
    const dialogRef = this.dialog.open(HistoryComponent, {
      data: {
        element,
      },
      width: "80%",
      maxHeight : '80%'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  RunManually(element: MarketDataJob) {
    const query = new MarketDataManualQuery();
    query.jobName = element.EndUserFriendlyName;
    query.isImmediate = true;
    query.executionDateTime = new Date();
    this._jobService.RunManually(query).subscribe(
      (res) => {
        this.getAll();
        setTimeout(() => this.getAll(), 60000);
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  Reschedule(element: MarketDataJob) {
    const dialogRef = this.dialog.open(RescheduleComponent, {
      data: {
        element,
      },
      width: "40%",
      maxHeight : '80%'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }
}
