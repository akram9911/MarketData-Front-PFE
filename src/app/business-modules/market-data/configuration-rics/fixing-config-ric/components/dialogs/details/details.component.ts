import { Component, Inject, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { FixingConfigRic } from "../../../models/fixing-config-ric.model";
import { FixingConfigRicService } from "../../../services/fixing-config-ric.service";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  config: FixingConfigRic;
  errors;

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: FixingConfigRic,
    private fixingConfigService: FixingConfigRicService
  ) {}

  ngOnInit(): void {
    this.fixingConfigService.GetById(this.data.ID).subscribe(
      (res) => {
        this.config = res;
      },
      (err) => {
        this.errors = err;
      }
    );
  }
}
