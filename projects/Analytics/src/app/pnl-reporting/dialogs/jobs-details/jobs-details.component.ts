import { Component, Inject, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-jobs-details",
  templateUrl: "./jobs-details.component.html",
  styleUrls: ["./jobs-details.component.scss"],
})
export class JobsDetailsComponent implements OnInit {
  constructor(
    public dialogRef: MatDialogRef<JobsDetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public jobs: any[]
  ) {}

  ngOnInit(): void {}
}
