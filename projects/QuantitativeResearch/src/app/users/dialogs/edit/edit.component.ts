import { Component, OnInit, Inject } from "@angular/core";
import { UserService } from "../../services/user.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { User } from "../../models/user.model";
import { RoleService } from "../../../role/services/role.service";
import { Role } from "../../../role/models/role.model";
import { RequestType } from "../../../type-request/models/requestType.model";
import { RequestTypeService } from "../../../type-request/services/requestType.service";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  user: User;
  roleList: Role[] = [];
  Departments: RequestType[] = [];

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _uService: UserService,
    private _roleService: RoleService,
    private _requestTypeService: RequestTypeService
  ) {}

  ngOnInit() {
    this.user = this.data.element;
    this._roleService.GetPagedList(1, 9999999).subscribe((res) => {
      this.roleList = res.body;
    });
    this._requestTypeService.GetPagedList(1, 9999999).subscribe((res) => {
      this.Departments = res.body;
    });
  }

  onNoClick(): void {
    this.ngOnInit();
    this.dialogRef.close();
  }

  submit() {
    this._uService.Update(this.user.ID, this.user).subscribe((res) => {
      this.dialogRef.close(1);
    });
  }
}
