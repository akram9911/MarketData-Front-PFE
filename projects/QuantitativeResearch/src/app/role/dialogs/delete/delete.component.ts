import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { RoleService } from "../../services/role.service";
import { Role } from "../../models/role.model";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  role: Role;
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _roleService: RoleService
  ) {}

  ngOnInit() {
    this._roleService.GetById(this.data.element.ID).subscribe((res) => {
      this.role = res;
    });
  }

  Delete() {
    this._roleService.Delete(this.role.ID).subscribe(
      (x) => {
        this.dialogRef.close(1);
      },
      (err) => {
        console.log(err);
        this.dialogRef.close(0);
      }
    );
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
