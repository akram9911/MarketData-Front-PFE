import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material";
import { TenorService } from "../../services/tenor.service";
import { Tenor } from "../../models/tenor.model";
import { TenorUnit } from "../../../common/enums/tenor-units.enum";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  //the new model to be added
  t: Tenor = new Tenor();

  tenorUnits = TenorUnit;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _tenorService: TenorService
  ) {}

  ngOnInit() {}

  onNoClick() {
    this.dialogRef.close();
  }

  submit() {
    this._tenorService.Add(this.t).subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
        } as DialogResponse);
      },
      (err) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Error,
        } as DialogResponse);
      }
    );
  }
}
