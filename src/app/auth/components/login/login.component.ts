import { Component, OnInit, Inject } from "@angular/core";
import { AuthenticationService } from "../../services/authentication.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { AccountService } from "projects/Security/src/app/users/services/account.service";
import Swal from "sweetalert2";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { Store } from "@ngrx/store";
import { LogIn } from "src/app/store/actions/auth.action";

@Component({
  selector: "app-login",
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.scss"],
})
export class LoginComponent implements OnInit {
  username: string;
  password: string;
  showSpinner = true;
  AD = false;
  isLoading = false;
  hidePassword = true
  error;
  constructor(
    private authenticationService: AuthenticationService,
    private accountService: AccountService,
    public dialogRef: MatDialogRef<LoginComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notification: MatSnackBar,
    private store: Store
  ) {}

  ngOnInit() {}

  login() {
    this.error = null;
    this.isLoading = true;
    this.authenticationService
      .login(this.username, this.password, this.AD)
      .subscribe(
        (res) => {
          this.authenticationService.accountInfo(res, this.AD).subscribe(
            (u) => {
              this.authenticationService.updateClaims(u.Id).subscribe(
                (user) => {
                  this.store.dispatch(new LogIn(user));
                  this.isLoading = false;
                  this.notification.open("Vous êtes bien connecté ! ", "Ok", {
                    duration: 5000,
                  });
                  this.dialogRef.close(1);
                },
                (err) => {
                  this.dialogRef.close(1);
                }
              );
            },
            (err) => {
              this.isLoading = false;
              this.error = err.error;
            }
          );
        },
        (err) => {
          this.isLoading = false;
          this.error = err.error;
        }
      );
  }

  // forgetPassword() {
  //   Swal.fire({
  //     title: "Submit your email",
  //     input: "email",
  //     inputAttributes: {
  //       autocapitalize: "off",
  //     },
  //     showCancelButton: true,
  //     confirmButtonText: "Ok",
  //     showLoaderOnConfirm: true,

  //     allowOutsideClick: () => !Swal.isLoading(),
  //   }).then((result) => {
  //     if (result.value != null) {
  //       this.accountService
  //         .GetUserInfoFromEmail(result.value)
  //         .subscribe((res) => {
  //           this.accountService.ResetPassword(res.Id).subscribe((res) => {
  //             Swal.fire(
  //               "Success",
  //               "A confirmation email has been sent to your email account.",
  //               "success"
  //             );
  //           });
  //         });
  //     }
  //   });
  // }
  forgetPassword() {
    Swal.fire({
      title: "Submit your email",
      input: "email",
      inputAttributes: {
        autocapitalize: "off",
      },
      showCancelButton: true,
      confirmButtonText: "Ok",
      showLoaderOnConfirm: true,

      allowOutsideClick: () => !Swal.isLoading(),
    }).then((result) => {
      if (result.value != null) {
        this.accountService.ResetPassword(result.value).subscribe((res) => {
          Swal.fire(
            "Success",
            "A confirmation email has been sent to your email account.",
            "success"
          );
        });
      }
    });
  }
}
