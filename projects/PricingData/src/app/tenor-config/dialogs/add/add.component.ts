import { Component, OnInit, Inject } from "@angular/core";
import { TenorConfigService } from "../../services/tenorconfig.service";
import { TenorConfig } from "../../models/tenorconfig.model";
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Compounding } from "src/app/core/models/enums/compounding.enum";
import { CurveTable } from "src/app/core/models/enums/curve-table.enum";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"]
})
export class AddComponent implements OnInit {
  //the new model to be added
  t: TenorConfig = null;
  compounding = Compounding;
  curveTable = CurveTable;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _tenorService: TenorConfigService
  ) {}

  ngOnInit() {
    this.t = new TenorConfig();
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
