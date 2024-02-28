import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { RoleService } from "../../services/role.service";
import { Role } from "../../models/role.model";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  role: Role;
  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _roleService: RoleService
  ) {}

  ngOnInit() {
    this.role = new Role();
  }

  submit() {
    this._roleService.Add({ Name: this.role.Name }).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        this.errors = err;
        console.log(this.errors.ShortName.length > 0);
      }
    );
  }

  onNoClick() {
    this.dialogRef.close();
  }
}
