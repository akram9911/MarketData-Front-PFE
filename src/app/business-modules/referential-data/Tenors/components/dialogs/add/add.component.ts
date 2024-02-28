import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { TenorService } from "../../../services/tenor.service";
import { Tenor } from "../../../models/tenor.model";
import { TenorUnit } from "../../../../common/enums/tenor-units.enum";
import {FormControl } from '@angular/forms';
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
  t: Tenor = new Tenor();

  tenorUnits = TenorUnit;
  errors;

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
        this.errors = err;
      }
    );
  }
}
