import { Component, Inject, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { CurveConfigRic } from "../../../models/curve-config-ric.model";
import { CurveConfigRicService } from "../../../services/curve-config-ric.service";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  config: CurveConfigRic;
  errors;

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: CurveConfigRic,
    private curveConfigService: CurveConfigRicService
  ) {}

  ngOnInit(): void {
    this.curveConfigService.GetById(this.data.ID).subscribe(
      (res) => {
        this.config = res;
      },
      (err) => {
        this.errors = err;
      }
    );
  }
}
