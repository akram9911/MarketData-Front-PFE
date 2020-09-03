import { Component, OnInit, Inject } from "@angular/core";
import { GeneralInfoErrorService } from "../../../home/services/general-info-error.service";
import { GeneralInfoError } from "../../../home/models/general-info-error.model";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  error: GeneralInfoError = null;
  isLoadingResults: boolean = false;

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: GeneralInfoError,
    private generalInfoErrorService: GeneralInfoErrorService
  ) {}

  ngOnInit() {
    this.isLoadingResults = true;
    this.generalInfoErrorService.GetById(this.data.ID).subscribe((res) => {
      this.error = res;
      this.isLoadingResults = false;
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
