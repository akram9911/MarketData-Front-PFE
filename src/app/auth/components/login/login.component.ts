import { Component, OnInit, Inject } from '@angular/core';
import { AuthenticationService } from '../../services/authentication.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  username: string;
  password: string;
  showSpinner: boolean = true;
  AD: boolean = false;
  isLoading: boolean = false;
  error;
  constructor(
    private authenticationService: AuthenticationService,
    public dialogRef: MatDialogRef<LoginComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notification: MatSnackBar
  ) {}

  ngOnInit() {}

  login() {
    this.error = null;
    this.isLoading = true;
    this.authenticationService
      .login(this.username, this.password, this.AD)
      .subscribe(
        res => {
          this.authenticationService.accountInfo(res, this.AD).subscribe(
            u => {
              this.authenticationService.updateClaims(u.Id).subscribe(
                u => {
                  this.isLoading = false;
                  this.notification.open("Vous êtes bien connecté ! ", "Ok", {
                    duration: 5000
                  });
                  this.dialogRef.close(1);
                },
                err => {
                  this.dialogRef.close(1);
                }
              );
            },
            err => {
              this.isLoading = false;
              this.error = err.error;
            }
          );
        },
        err => {
          this.isLoading = false;
          this.error = err.error;
        }
      );
  }

}
