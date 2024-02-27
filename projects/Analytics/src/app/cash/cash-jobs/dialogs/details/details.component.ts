import { Component, OnInit, Inject } from "@angular/core";
import { CashJob } from "../../models/cash-job.model";
import { CashJobService } from "../../services/cash-job.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  selectedJob: CashJob;
  errors: any;
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _jobService: CashJobService
  ) {}

  ngOnInit() {
    this.selectedJob = new CashJob();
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
