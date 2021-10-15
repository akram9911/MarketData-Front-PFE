import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { AccountService } from "projects/Security/src/app/users/services/account.service";

@Component({
  selector: "app-change-password",
  templateUrl: "./change-password.component.html",
  styleUrls: ["./change-password.component.scss"],
})
export class ChangePasswordComponent implements OnInit {
  oldPassword: string = "";
  newPassword: string = "";

  errors;

  successFlag: boolean = false;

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
          console.log(err);
          this.errors = err;
        }
      );
  }
}
