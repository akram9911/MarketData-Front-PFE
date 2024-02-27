import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ProjectService } from "../../../category/services/project.service";
import { Project } from "../../../category/models/project.model";
import { RoleService } from "../../services/role.service";
import { Role } from "../../models/role.model";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  role: Role;
  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _roleService: RoleService
  ) {}

  ngOnInit() {
    this.role = new Role();
    this._roleService.GetById(this.data.element.ID).subscribe((res) => {
      this.role = res;
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  submit(): void {
    this._roleService.Update(this.role.ID, this.role).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        console.log(err);
        this.dialogRef.close(0);
      }
    );
  }
}
