import { Component, OnInit, Inject } from "@angular/core";
import { UserService } from "../../services/user.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { User } from "../../models/user.model";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  user: User;
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _uService: UserService
  ) {}

  ngOnInit() {
    this._uService.GetById(this.data.element.ID).subscribe((res) => {
      this.user = res;
    });
  }

  Delete() {
    this._uService.Delete(this.user.ID).subscribe(
      (x) => {
        this.dialogRef.close(1);
      },
      (err) => {
        console.log(err);
        this.dialogRef.close(0);
      }
    );
  }

  onNoClick(): void {
    this.dialogRef.close(0);
  }
}
