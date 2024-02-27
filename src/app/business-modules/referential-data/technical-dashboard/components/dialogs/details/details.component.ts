import { Component, OnInit, Inject } from "@angular/core";
import { GeneralInfoErrorService } from "../../../../home/services/general-info-error.service";
import { GeneralInfoError } from "../../../../home/models/general-info-error.model";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  error: GeneralInfoError = null;
  isLoadingResults = false;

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
