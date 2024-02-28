import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MarketDataJobsService } from "../../../services/market-data-jobs.service";
import { MarketDataJob } from "../../../models/market-data-job.model";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  selectedJob: MarketDataJob;
  errors: any;
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _jobService: MarketDataJobsService
  ) {}

  ngOnInit() {
    this.selectedJob = new MarketDataJob();
    this._jobService.GetById(this.data.element.EndUserFriendlyName).subscribe(
      (res) => {
        this.selectedJob = res;
      },
      (err) => {
        this.errors = err;
      }
    );
  }
}
