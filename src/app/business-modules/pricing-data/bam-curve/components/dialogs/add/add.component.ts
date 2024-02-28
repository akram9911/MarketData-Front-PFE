import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { BAMCurveService } from "../../../services/bamcurve.service";
import { BAMCurve } from "../../../models/bamcurve.model";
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
  // the new model to be added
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
    this.dialogRef.close({
      status: DialogResponseStatus.Cancel,
    } as DialogResponse);
  }

  submit() {
    this._bcService.Add(this.bc).subscribe(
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
