import { Component, Inject, OnInit } from "@angular/core";
import {
  MatDialog,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from "@angular/material/dialog";
import { ExtractPathFromProjectName } from "src/app/core/helpers/project-paths";
import { BaseModelService } from "src/app/core/ui/components/label-config/services/model.service";
import { environment } from "src/environments/environment";
import { AddComponent } from "../../../roles/dialogs/add/add.component";
import { Role } from "../../../roles/models/role.model";
import { RoleService } from "../../../roles/services/role.service";
import { PERMISSIONS } from "./data/permissions";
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

  endpoints = [
    {
      verb: "POST",
      path: "/Endpoint/path/{id}",
      active: false,
    },
    {
      verb: "GET",
      path: "/Endpoint/path/to/{id}",
      active: true,
    },
    {
      verb: "DELETE",
      path: "/Endpoint/get/path",
      active: false,
    },
    {
      verb: "PUT",
      path: "/Endpoint/edit",
      active: false,
    },
    {
      verb: "POST",
      path: "/Endpoint/search/{id}",
      active: true,
    },
    {
      verb: "PUT",
      path: "/Endpoint/edit",
      active: false,
    },
    {
      verb: "POST",
      path: "/Endpoint/search/{id}",
      active: true,
    },
    {
      verb: "PUT",
      path: "/Endpoint/edit",
      active: false,
    },
    {
      verb: "POST",
      path: "/Endpoint/search/{id}",
      active: true,
    },
  ];

  constructor(
    public dialogRef: MatDialogRef<RoleConfigComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private roleService: RoleService,
    private dialog: MatDialog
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

  ConfigEntities(element): void {
    const dialogRef = this.dialog.open(EntitiesComponent, {
      data: {
        ProjectName: this.data.Name,
        SelectedPermissions: element.Permissions
      },
      width: "80%",
      height: "80%",
      disableClose: true,
    });
  }

  addRole(): void {
    this.configuredRoles.push({
      Role: this.selectedRole,
      Permissions: PERMISSIONS.filter((x) => x.DefaultPermissionId == null).map(
        (x) => {
          return {
            Name: x.Name,
            Value: false,
            Description: x.Description,
            Exclusive: x.Exclusive,
            Disabled: false,
            DefaultPermissionId : x.DefaultPermissionId,
            Id : x.Id
          };
        }
      ),
      ExclusivePermission : false
    });
  }

  deleteRoleProject(idx : number) : void {
    this.configuredRoles.splice(idx,1)
  }

  permissionsConstraints(ev, p: any, cr: any): void {
    if (p.Exclusive) {
      if (ev.checked) {
        cr.Permissions.filter((x) => x.Name != p.Name).map((x) => {
          x.Value = false;
          x.Disabled = true;
        });
        cr.ExclusivePermission = true
      } else {
        cr.Permissions.filter((x) => x.Name != p.Name).map((x) => {
          x.Value = false;
          x.Disabled = false;
        });
        cr.ExclusivePermission = false
      }
    }
  }

  createNewRole(): void {
    const dialogRef = this.dialog.open(AddComponent, {
      data: {},
      width: "40%",
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((res) => {
      this.fillLists();
    });
  }
}
