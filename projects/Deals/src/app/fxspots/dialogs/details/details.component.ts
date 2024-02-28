import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import {
  DealHubType,
  DealService,
} from "../../../deals-hub/services/deal.service";
import { FxSpot } from "../../models/fxspot.model";
import { FxSpotService } from "../../services/fxspot.service";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  errors;
  selectedFxSpot: FxSpot;
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _FxSpotService: FxSpotService,
    private dealService: DealService
  ) {}

  ngOnInit() {
    if (this.data.source == "dealHub") {
      this.dealService
        .GetById(this.data.element.ID, DealHubType.FXSpot)
        .subscribe(
          (res) => {
            this.selectedFxSpot = res;
          },
          (err) => {
            // TODO
            this.errors = err;
          }
        );
    } else {
      this._FxSpotService.GetById(this.data.element.ID).subscribe(
        (res) => {
          this.selectedFxSpot = res;
        },
        (err) => {
          // TODO
        }
      );
    }
  }
  onNoClick(): void {
    this.dialogRef.close();
  }
}
