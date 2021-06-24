import { Component, Inject, OnInit } from "@angular/core";
import {
  MatDialog,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { ExtractPathFromProjectName } from "src/app/core/helpers/project-paths";
import { BaseModelService } from "src/app/core/ui/components/label-config/services/model.service";
import { environment } from "src/environments/environment";
import { Permission } from "../../../common/models/permission.model";
import { PermissionService } from "../../../common/services/permission.service";
import { AddComponent } from "../../../roles/dialogs/add/add.component";
import { Role } from "../../../roles/models/role.model";
import { RoleService } from "../../../roles/services/role.service";
import { ENDPOINTS } from "./data/actions";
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

  controllers = [];
  configuredRoles = [];

  permissions : Permission[] = []

  constructor(
    public dialogRef: MatDialogRef<RoleConfigComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private roleService: RoleService,
    private dialog: MatDialog,
    private snackbar: MatSnackBar,
    private permissionService : PermissionService
  ) {}

  ngOnInit(): void {
    this.selectedProject = this.data;
    this.fillLists();
    this.groupEndpoints();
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

    this.permissionService.GetAll().subscribe(res => {
      this.permissions = res
    }, err => {
      this.permissions = []
    })
  }

  ConfigEntities(element): void {
    const dialogRef = this.dialog.open(EntitiesComponent, {
      data: {
        Project: this.data,
        SelectedPermissions: element.Permissions,
        AllPermissions : this.permissions
      },
      width: "80%",
      height: "80%",
      disableClose: true,
    });
  }

  groupEndpoints(): void {
    const groupedEndpoints = ENDPOINTS.reduce((groups, curr) => {
      const grp = curr.Controller.Name;
      if (!groups[grp]) {
        groups[grp] = {
          Name: curr.Controller.Name,
          Endpoints: [],
        };
      }
      groups[grp].Endpoints.push({
        Action: curr.Action,
        Permission: curr.Permission,
        CanExecute: false,
      });
      return groups;
    }, []);

    Object.keys(groupedEndpoints).map((group) => {
      this.controllers.push({
        Name: groupedEndpoints[group].Name,
        Endpoints: groupedEndpoints[group].Endpoints,
      });
    });
  }

  changeEndpointState(cr: any): void {
    this.controllers.forEach((x) => {
      x.Endpoints.map((e) => {
        e.CanExecute = cr.Permissions.filter(
          (p) =>
            p.Id == e.Permission.Id || p.Id == e.Permission.DefaultPermissionId
        ).some((p) => p.Value);
      });
    });
  }
  toggleControllerState(ev, controller: any): void {}

  addRole(): void {
    if (
      this.configuredRoles.find((x) => x.Role.Name == this.selectedRole.Name) == null
    ) {
      this.configuredRoles.push({
        Role: this.selectedRole,
        Permissions: this.permissions.filter(x => x.ProjectPermission).map((x) => {
          return {
            Name: x.Name,
            Value: false,
            Description: x.Description,
            Exclusive: x.Exclusive,
            Disabled: false,
            DefaultPermissionId: x.DefaultPermissionId,
            Id: x.Id,
          };
        }),
        ExclusivePermission: true,
      });
    } else {
      this.snackbar.open(
        "The selected role already exists in the configured roles list for this projet.",
        "Ok",
        {
          duration: 5000,
        }
      );
    }
  }

  getExculsivePermissions(cr: any, exclusive: boolean = false): any[] {
    return cr.Permissions.filter((x) => x.Exclusive == exclusive);
  }

  deleteRoleProject(idx: number): void {
    this.configuredRoles.splice(idx, 1);
  }

  permissionsConstraints(ev, p: any, cr: any): void {
    this.changeEndpointState(cr);
    if (p.Exclusive) {
      if (ev.checked) {
        cr.Permissions.filter((x) => x.Name != p.Name).map((x) => {
          x.Value = false;
          x.Disabled = true;
        });
      } else {
        cr.Permissions.filter((x) => x.Name != p.Name).map((x) => {
          x.Value = false;
          x.Disabled = false;
        });
      }
      cr.ExclusivePermission = true;
    } else {
      if (p.Name == "Update" && ev.checked) {
        cr.ExclusivePermission = false;
      } else {
        cr.ExclusivePermission = true;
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

  onNoClick(): void {
    this.dialogRef.close(null);
  }
}
