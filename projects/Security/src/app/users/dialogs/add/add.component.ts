import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { RegisterDto } from "../../models/register-dto.model";
import { UntypedFormGroup, UntypedFormBuilder, Validators } from "@angular/forms";
import { AccountService } from "../../services/account.service";
import { ApplicationTypeMap } from "../../models/user.model";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  _addForm: UntypedFormGroup;
  applicationTypes = ApplicationTypeMap;
  errors: any;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _accountService: AccountService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit() {
    this._addForm = this.fb.group({
      UserName: ["", [Validators.required]],
      FirstName: ["", [Validators.required]],
      LastName: ["", [Validators.required]],
      Password: ["", [Validators.required]],
      Email: ["", [Validators.required, Validators.email]],
      Active: [false, [Validators.required]],
      ApplicationType: ["", [Validators.required]],
    });
  }

  submit() {
    this._accountService.Register(this._addForm.value).subscribe((user) => {
      this._accountService
        .SendEmailAfterRegister(user.Id,location.origin)    
            .subscribe((res) => {
              this.dialogRef.close(1);
            });
    }
    ,
            (err) => {
              this.errors = err;
            }
    );
  }
}
