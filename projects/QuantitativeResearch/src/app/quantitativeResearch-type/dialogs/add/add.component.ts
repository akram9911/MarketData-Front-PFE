import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef as MatDialogRef, MAT_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/dialog";
import { QuantitativeResearchTypeService } from "../../services/quantitativeResearchType.service";
import { QuantitativeResearchType } from "../../models/quantitativeResearchType.model";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  // the new model to be added
  d: QuantitativeResearchType = null;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _qrTypeService: QuantitativeResearchTypeService
  ) {}

  ngOnInit() {
    this.d = new QuantitativeResearchType();
  }

  onNoClick() {
    this.dialogRef.close();
  }

  submit() {
    this._qrTypeService.Add(this.d).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        this.dialogRef.close(0);
      }
    );
  }
}
