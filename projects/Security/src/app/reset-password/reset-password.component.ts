import { Component, OnInit } from "@angular/core";
import {
  UntypedFormBuilder,
  FormControl,
  UntypedFormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { AccountService } from "../users/services/account.service";
import Swal from "sweetalert2";

export const passwordMatchValidator: ValidatorFn = (
  formGroup: UntypedFormGroup
): ValidationErrors | null => {
  if (formGroup.get("password").value === formGroup.get("password2").value) {
    return null;
  }
  else { return { passwordMismatch: true }; }
};

@Component({
  selector: "app-reset-password",
  templateUrl: "./reset-password.component.html",
  styleUrls: ["./reset-password.component.scss"],
})
export class ResetPasswordComponent implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: UntypedFormBuilder,
    private accountService: AccountService
  ) {}

  valid: false;
  userId;
  token;
  formGroup: UntypedFormGroup;
  errors$;

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((queryParams) => {
      this.userId = +queryParams.get("i");
      this.token = decodeURIComponent(queryParams.get("rt"));
      if (this.token == null && this.userId == null) {
        this.router.navigate(["/not-found"]);
      }
    });

    this.formGroup = this.fb.group(
      {
        password: ["", [Validators.required]],
        password2: ["", [Validators.required]],
      },
      { validator: passwordMatchValidator }
    );
  }

  /* Shorthands for form controls (used from within template) */
  get password() {
    return this.formGroup.get("password");
  }
  get password2() {
    return this.formGroup.get("password2");
  }

  onPasswordInput() {
    if (this.formGroup.hasError("passwordMismatch")) {
      this.password2.setErrors([{ passwordMismatch: true }]);
    }
    else { this.password2.setErrors(null); }
  }

  submit() {
    if (this.password.value != null) {
      this.accountService
        .ConfirmResetPassword(this.userId, this.token, this.password.value)
        .subscribe(
          (res) => {
            Swal.fire(
              "Success",
              "Your password has been successfully modified.",
              "success"
            ).then((res) => {
              this.router.navigate(["/"]);
            });
          },
          (err) => {
            this.errors$ = err;
          }
        );
    }
  }
}
