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
import { ValuationJob } from "./models/valuation-job.model";
import { ValuationJobService } from "./services/valuation-job.service";

@Component({
  selector: "app-valuation-jobs",
  templateUrl: "./valuation-jobs.component.html",
  styleUrls: ["./valuation-jobs.component.scss"],
})
export class ValuationJobsComponent extends PswCRUDComponent {
  errors;
  constructor(
    private valuationJobService: ValuationJobService,
    private sss: SidebarStateService,
    private _title: Title,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    protected route: ActivatedRoute
  ) {
    super(dialog, sss, _title, snackBar, route);
    this.title = "Valuation Jobs Management";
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
    this.valuationJobService.GetJobs().subscribe(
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

  History(element: ValuationJob) {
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

  RunManually(element: ValuationJob) {
    const query = new PricingDataManualQuery();
    query.jobName = element.EndUserFriendlyName;
    query.isImmediate = true;
    query.executionDateTime = new Date();
    this.valuationJobService.RunManually(query).subscribe(
      (res) => {
        this.getAll();
        setTimeout(() => this.getAll(), 60000);
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  Reschedule(element: ValuationJob) {
    const dialogRef = this.dialog.open(RescheduleComponent, {
      data: {
        element,
      },
      width: "60%",
      maxHeight: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  Details(element: ValuationJob) {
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
