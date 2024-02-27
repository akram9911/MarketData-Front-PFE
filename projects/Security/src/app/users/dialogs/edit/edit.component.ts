import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { RegisterDto } from "../../models/register-dto.model";
import { UntypedFormGroup, UntypedFormBuilder, Validators } from "@angular/forms";
import { AccountService } from "../../services/account.service";
import { ApplicationType, ApplicationTypeMap } from "../../models/user.model";
import { UserService } from "../../services/user.service";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  _editForm: UntypedFormGroup;
  applicationTypes = ApplicationTypeMap;
  errors;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _accountService: AccountService,
    private _userService: UserService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit() {
    this._editForm = this.fb.group({
      UserName: ["", [Validators.required]],
      FirstName: ["", [Validators.required]],
      LastName: ["", [Validators.required]],
      Email: ["", [Validators.required, Validators.email]],
      Active: ["", [Validators.required]],
      ApplicationType: ["", [Validators.required]],
    });

    this.fillForm();
  }

  fillForm() {
    this._userService.GetById(this.data.element.Id).subscribe(
      (res) => {
        this._editForm.patchValue({
          UserName: res.UserName,
          FirstName: res.FirstName,
          LastName: res.LastName,
          Email: res.Email,
          Active: res.Active,
          ApplicationType: res.ApplicationType,
        });
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  submit() {
    this._userService
      .Edit(this._editForm.value, this.data.element.Id)
      .subscribe(
        (res) => {
          this.dialogRef.close(1);
        },
        (err) => {
          this.errors = err;
        }
      );
  }
}
