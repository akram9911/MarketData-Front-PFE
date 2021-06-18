import { Component, Inject, OnInit } from "@angular/core";
import {
  MatDialog,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from "@angular/material/dialog";
import { ExtractPathFromProjectName } from "src/app/core/helpers/project-paths";
import { BaseModelService } from "src/app/core/ui/components/label-config/services/model.service";
import { environment } from "src/environments/environment";
import { PERMISSIONS } from "../../data/permissions";
import { PropertiesComponent } from "../properties/properties.component";

@Component({
  selector: "app-entities",
  templateUrl: "./entities.component.html",
  styleUrls: ["./entities.component.scss"],
})
export class EntitiesComponent implements OnInit {
  models = [];
  isLoading = true;
  constructor(
    public dialogRef: MatDialogRef<EntitiesComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private modelService: BaseModelService,
    private dialog: MatDialog
  ) {}

  fillLists(): void {
    this.isLoading = true;
    this.modelService
      .GetAll(
        environment.BASE_URL +
          `${ExtractPathFromProjectName(
            this.data.ProjectName
          )}api/v1/BaseModels`
      )
      .subscribe(
        (res) => {
          this.models = res.map((x) => {
            return {
              Model: x,
              Permissions: PERMISSIONS.filter(
                (x) => x.DefaultPermissionId == null
              ).map((per) => {
                return {
                  Name: per.Name,
                  Value: this.permissionInheritence(per),
                  Description: per.Description,
                  Exclusive: per.Exclusive,
                  Disabled: false,
                };
              }),
              AdvancedConfiguration: true,
            };
          });
          this.isLoading = false;
        },
        (err) => {
          console.log(err);
          this.models = [];
          this.isLoading = false;
        }
      );
  }

  permissionInheritence(per): boolean {
    const updateFlag = this.data.SelectedPermissions.find(
      (x) => x.Name == "Update"
    ).Value;
    if (updateFlag) {
      switch (per.Name) {
        case "Update":
          return true;
        case "Read":
          return true;
        default:
          return false;
      }
    } else {
      return false;
    }
  }

  permissionsConstraints(ev, p: any, e: any): void {
    if (p.Name == "Read"  ) {
      if (!ev.checked) {
        e.AdvancedConfiguration = false;
        e.Permissions.map((p) => {
          p.Value = false;
        });
      } else {
        e.AdvancedConfiguration = true;
      }
    }
  }

  ConfigProperties(entity: string): void {
    const dialogRef = this.dialog.open(PropertiesComponent, {
      data: {
        EntityName: entity,
        ProjectName: this.data.ProjectName,
      },
      width: "80%",
      height: "80%",
      disableClose: true,
    });
  }

  ngOnInit(): void {
    this.fillLists();
  }

  onNoClick(): void {
    this.dialogRef.close(null);
  }
}
