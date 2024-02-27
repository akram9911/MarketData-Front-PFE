import { Component, OnInit, Inject } from "@angular/core";
import { AddinService } from "../../services/addin.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { Addin } from "../../models/addin.model";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  addin: Addin;
  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _addinService: AddinService
  ) {}

  ngOnInit() {
    this.addin = new Addin();
  }

  submit() {
    this._addinService
      .Add({ Name: this.addin.Name, Version: this.addin.Version })
      .subscribe(
        (res) => {
          this.dialogRef.close(1);
        },
        (err) => {
          this.errors = err;
        }
      );
  }

  onNoClick() {
    this.dialogRef.close();
  }
}
