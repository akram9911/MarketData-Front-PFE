import { Component, OnInit, Inject } from "@angular/core";
import { ClaimService, ClaimFactory } from "../../services/claim.service";
import { Claim } from "../../models/claim.model";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  _claimService: ClaimService<any>;
  _claimElement: Claim;
  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _serviceFactory: ClaimFactory
  ) {}

  ngOnInit() {
    this._claimService = this._serviceFactory.Get(this.data.category);
    this._claimElement = new Claim();
  }

  submit() {
    this._claimService.Add(this._claimElement).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        this.errors = err;
        console.log(this.errors.ShortName.length > 0);
      }
    );
  }

  onNoClick() {
    this.dialogRef.close();
  }
}
