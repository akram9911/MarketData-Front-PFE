import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { AddinService } from "../../services/addin.service";
import { Addin } from "../../models/addin.model";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  addin: Addin;
  errors;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _addinService: AddinService
  ) {}

  ngOnInit() {
    this.addin = new Addin();
    this._addinService.GetById(this.data.element.Id).subscribe(
      (res) => {
        this.addin = res;
      },
      (err) => {
        console.log(err);
      }
    );
  }

  submit() {
    this._addinService
      .Edit(
        { Name: this.addin.Name, Version: this.addin.Version },
        this.addin.Id
      )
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
