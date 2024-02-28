import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { AccountService } from "projects/Security/src/app/users/services/account.service";

@Component({
  selector: "app-change-password",
  templateUrl: "./change-password.component.html",
  styleUrls: ["./change-password.component.scss"],
})
export class ChangePasswordComponent implements OnInit {
  oldPassword = "";
  newPassword = "";

  errors;

  successFlag = false;

  constructor(
    private _accountService: AccountService,
    public dialogRef: MatDialogRef<ChangePasswordComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notification: MatSnackBar
  ) {}

  ngOnInit() {}

  valider() {
    this._accountService
      .ChangePassword(this.oldPassword, this.newPassword)
      .subscribe(
        (res) => {
          this.successFlag = true;
          this.dialogRef.close(1);
          this.notification.open("Mot de passe bien changé ! ", "Ok", {
            duration: 5000,
          });
        },
        (err) => {
          this.errors = err.message;
        }
      );
  }
}
