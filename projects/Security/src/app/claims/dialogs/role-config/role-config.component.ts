import { Component, Inject, OnInit } from "@angular/core";
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { ExtractPathFromProjectName } from "src/app/core/helpers/project-paths";
import { BaseModelService } from "src/app/core/ui/components/label-config/services/model.service";
import { environment } from "src/environments/environment";
import { Role } from "../../../roles/models/role.model";
import { RoleService } from "../../../roles/services/role.service";
import { EntitiesComponent } from "./overlays/entities/entities.component";

@Component({
  selector: "app-role-config",
  templateUrl: "./role-config.component.html",
  styleUrls: ["./role-config.component.scss"],
})
export class RoleConfigComponent implements OnInit {
  errors;
  roles: Role[] = [];
  selectedRole;
  selectedProject;

  configuredRoles = [];
  models = []
  constructor(
    public dialogRef: MatDialogRef<RoleConfigComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private roleService: RoleService,
    private dialog : MatDialog
  ) {}

  ngOnInit(): void {
    this.selectedProject = this.data;
    this.fillLists();
  }

  fillLists(): void {
    this.roleService.GetAll().subscribe(
      (res) => {
        this.roles = res;
      },
      (err) => {
        this.roles = [];
        this.errors = err;
      }
    );
  }

  ConfigEntities() : void {
    const dialogRef = this.dialog.open(EntitiesComponent, {
      data: {
        ProjectName: this.data.Name,
      },
      width: "80%",height:"80%",disableClose : true
    });
  }

  addRole(): void {
    this.configuredRoles.push({
      Role: this.selectedRole,
      Permissions: [
        { Name: "Update", Value: false },
        { Name: "Delete", Value: false },
        { Name: "ReadOnly", Value: false },
        { Name: "Full Access", Value: false },
        { Name: "Can Execute", Value: false },
      ],
    });
  }
}
