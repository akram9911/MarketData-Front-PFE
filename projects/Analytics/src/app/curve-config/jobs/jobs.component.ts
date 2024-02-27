import { Component, OnInit } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { PricingDataManualQuery } from "src/app/business-modules/pricing-data/job-monitor/models/pricing-data-manual-query.model";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { DetailsComponent } from "./dialogs/details/details.component";
import { HistoryComponent } from "./dialogs/history/history.component";
import { RescheduleComponent } from "./dialogs/reschedule/reschedule.component";
import { CurveConfigJob } from "./models/curve-config-job.model";
import { CurveConfigJobService } from "./services/curve-config-job.service";

@Component({
  selector: "app-jobs",
  templateUrl: "./jobs.component.html",
  styleUrls: ["./jobs.component.scss"],
})
export class JobsComponent extends PswCRUDComponent {
  errors;
  constructor(
    private curvconfigJobService: CurveConfigJobService,
    private sss: SidebarStateService,
    private _title: Title,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    protected route: ActivatedRoute
  ) {
    super(dialog, sss, _title, snackBar, route);
    this.title = "Curve Configuration Jobs Management";
    this.displayedColumns = this.columns = [
      "EndUserFriendlyName",
      "LastRunDate",
      "IsRunning",
      "IsScheduled",
      "Operations",
    ];
    this.IsPagedComponent = false;
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.getAll();
  }

  getAll(): void {
    this.curvconfigJobService.GetJobs().subscribe(
      (res) => {
        this.listData.data = res;
        this.isLoadingResults = false;
      },
      (err) => {
        this.listData.data = [];
        this.isLoadingResults = false;
      }
    );
  }

  History(element: CurveConfigJob) {
    const dialogRef = this.dialog.open(HistoryComponent, {
      data: {
        element,
      },
      width: "80%",
      height: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  RunManually(element: CurveConfigJob) {
    const query = new PricingDataManualQuery();
    query.jobName = element.EndUserFriendlyName;
    query.isImmediate = true;
    query.executionDateTime = new Date();
    this.curvconfigJobService.RunManually(query).subscribe(
      (res) => {
        this.getAll();
        setTimeout(() => this.getAll(), 60000);
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  Reschedule(element: CurveConfigJob) {
    const dialogRef = this.dialog.open(RescheduleComponent, {
      data: {
        element,
      },
      width: "60%",
      height: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  Details(element: CurveConfigJob) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element,
      },
      width: "60%",
      maxHeight: "80%",
      height: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }
}
