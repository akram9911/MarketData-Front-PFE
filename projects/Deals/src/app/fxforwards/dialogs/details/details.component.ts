import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { FxForward } from "../../models/fxforward.model";
import { FxForwardService } from "../../services/fxforward.service";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  selectedForward: FxForward;
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _FXForwardService: FxForwardService
  ) {}

  ngOnInit() {
    this._FXForwardService.GetById(this.data.element.ID).subscribe(
      (res) => {
        this.selectedForward = res;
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
