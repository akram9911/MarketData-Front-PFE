import { Component, OnInit, Inject } from "@angular/core";
import { ClaimService, ClaimFactory } from "../../services/claim.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { Claim } from "../../models/claim.model";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  _claimElement;
  _claimService: ClaimService<any>;
  errors;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _serviceFactory: ClaimFactory
  ) {}

  ngOnInit() {
    this._claimService = this._serviceFactory.Get(this.data.category);
    this._claimElement = new Claim();
    this._claimService.GetById(this.data.element.Id).subscribe((res) => {
      this._claimElement = res;
    });
  }

  submit() {
    this._claimService
      .Update(this._claimElement.Id, this._claimElement)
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
