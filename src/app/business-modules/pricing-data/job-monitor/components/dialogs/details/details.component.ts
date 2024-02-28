import { Component, OnInit, Inject } from "@angular/core";
import { PricingDataJob } from "../../../models/job.model";
import { JobService } from "../../../services/job.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  selectedJob: PricingDataJob;
  errors: any;
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _jobService: JobService
  ) {}

  ngOnInit() {
    this.selectedJob = new PricingDataJob();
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
