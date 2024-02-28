import { Component, Inject, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ForexConfigRic } from "../../../models/forex-config-ric.model";
import { ForexConfigRicService } from "../../../services/forex-config-ric.service";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  config: ForexConfigRic;
  errors;

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ForexConfigRic,
    private configService: ForexConfigRicService
  ) {}

  ngOnInit(): void {
    this.configService.GetById(this.data.ID).subscribe(
      (res) => {
        this.config = res;
      },
      (err) => {
        this.errors = err;
      }
    );
  }
}
