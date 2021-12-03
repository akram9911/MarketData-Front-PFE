import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { FxSpot } from "../../models/fxspot.model";
import { FxSpotService } from "../../services/fxspot.service";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  selectedFxSpot: FxSpot;
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _FxSpotService: FxSpotService
  ) {}

  ngOnInit() {
    this._FxSpotService.GetById(this.data.element.ID).subscribe(
      (res) => {
        this.selectedFxSpot = res;
      },
      (err) => {
        // TODO
      }
    );
  }
  onNoClick(): void {
    this.dialogRef.close();
  }
}
