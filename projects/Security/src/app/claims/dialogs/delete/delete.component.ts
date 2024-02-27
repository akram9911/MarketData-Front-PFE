import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ClaimFactory, ClaimService } from "../../services/claim.service";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  _claimService: ClaimService<any>;

  errors;

  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _claimFactory: ClaimFactory
  ) {}

  ngOnInit() {
    this._claimService = this._claimFactory.Get(this.data.category);
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  delete() {
    this._claimService.Delete(this.data.element.Id).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        this.errors = err;
      }
    );
  }
}
