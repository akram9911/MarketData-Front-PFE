import { Component, OnInit, ViewChild } from "@angular/core";
import { JobService } from "../services/job.service";
import { Title } from "@angular/platform-browser";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { HistoryComponent } from "./dialogs/history/history.component";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { PricingDataJob } from "../models/job.model";
import { RescheduleComponent } from "./dialogs/reschedule/reschedule.component";
import { DetailsComponent } from "./dialogs/details/details.component";
import { PricingDataManualQuery } from "../models/pricing-data-manual-query.model";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import * as Titles from "../../common/strings";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-job-monitor",
  templateUrl: "./job-monitor.component.html",
  styleUrls: ["./job-monitor.component.scss"],
})
export class JobMonitorComponent extends PswCRUDComponent {
  errors;

  constructor(
    private _jobService: JobService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private snackBarNotification: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.jobsTitle;
    this.displayedColumns = this.columns = [
      "EndUserFriendlyName",
      "LastRunDate",
      "IsRunning",
      "IsScheduled",
      "Operations",
    ];
    this.IsPagedComponent = false;
  }

  ngOnInit() {
    super.ngOnInit();
    this.getAll();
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

  History(element: PricingDataJob) {
    const dialogRef = this.dialog.open(HistoryComponent, {
      data: {
        element,
      },
      width: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  RunManually(element: PricingDataJob) {
    const query = new PricingDataManualQuery();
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

  Reschedule(element: PricingDataJob) {
    const dialogRef = this.dialog.open(RescheduleComponent, {
      data: {
        element,
      },
      width: "60%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  Details(element: PricingDataJob) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element,
      },
      width: "60%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }
}
