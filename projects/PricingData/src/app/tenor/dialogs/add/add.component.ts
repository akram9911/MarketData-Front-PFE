import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TenorService } from "../../services/tenor.service";
import { Tenor } from "../../models/tenor.model";
import { TenorUnit } from "src/app/core/models/enums/tenor-units.enum";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"]
})
export class AddComponent implements OnInit {
  //the new model to be added
  t: Tenor = null;

  tenorUnits = TenorUnit;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _tenorService: TenorService
  ) {}

  ngOnInit() {
    this.t = new Tenor();
  }

  onNoClick() {
    this.dialogRef.close();
  }

  submit() {
    this._tenorService.Add(this.t).subscribe(
      res => {
        this.dialogRef.close(1);
      },
      err => {
        this.dialogRef.close(0);
      }
    );
  }
}
