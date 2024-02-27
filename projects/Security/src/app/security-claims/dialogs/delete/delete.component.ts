import { Component, OnInit, Inject } from "@angular/core";
import { SecurityClaimService } from "../../services/security-claim.service";
import { Observable, forkJoin } from "rxjs";
import { SecurityClaim } from "../../models/security-claim.model";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _securityClaimService: SecurityClaimService
  ) {}

  ngOnInit() {
    console.log(this.data);
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  delete() {
    if (this.data.element.Datas.length > 0) {
      const datasObs: Observable<any>[] = [];
      this.data.element.Datas.forEach((x) => {
        datasObs.push(
          this._securityClaimService.DeleteData(this.data.element.Id, x.Id)
        );
      });

      forkJoin(datasObs).subscribe(
        (res) => {
          this._securityClaimService
            .Delete(this.data.element.Id)
            .subscribe((res) => {
              this.dialogRef.close(1);
            });
        },
        (err) => {
          this.dialogRef.close(-1);
        }
      );
    } else {
      this._securityClaimService
        .Delete(this.data.element.Id)
        .subscribe((res) => {
          this.dialogRef.close(1);
        });
    }
  }
}
