import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { BAMCurveService } from "../../services/bamcurve.service";
import { BAMCurve } from "../../models/bamcurve.model";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"]
})
export class AddComponent implements OnInit {
  //the new model to be added
  bc = null;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _bcService: BAMCurveService
  ) {}

  ngOnInit() {
    this.bc = new BAMCurve();
  }

  onNoClick() {
    this.dialogRef.close();
  }

  submit() {
    this._bcService.Add(this.bc).subscribe(
      res => {
        this.dialogRef.close(1);
      },
      err => {
        this.dialogRef.close(0);
      }
    );
  }
}
