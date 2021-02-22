import { Component, OnInit, Inject } from "@angular/core";
import { TenorConfigService } from "../../services/tenorconfig.service";
import { TenorConfig } from "../../models/tenorconfig.model";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material";
import { Compounding } from "../../../common/enums/compounding.enum";
import { CurveTable } from "../../../common/enums/curve-table.enum";
import { DialogResponse, DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";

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
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
        } as DialogResponse);
      },
      err => {
        this.dialogRef.close({
          status: DialogResponseStatus.Error,
        } as DialogResponse);
      }
    );
  }
}
