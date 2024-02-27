import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { RoleService } from "../../services/role.service";
import { Role } from "../../models/role.model";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  role: Role;
  errors;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _roleService: RoleService
  ) {}

  ngOnInit() {
    this.role = new Role();
    this._roleService.GetById(this.data.element.Id).subscribe((res) => {
      this.role = res;
    });
  }

  submit() {
    this._roleService.Edit({ Name: this.role.Name }, this.role.Id).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        this.errors = err;
        console.log(this.errors.Name.length > 0);
      }
    );
  }

  onNoClick() {
    this.dialogRef.close();
  }
}
