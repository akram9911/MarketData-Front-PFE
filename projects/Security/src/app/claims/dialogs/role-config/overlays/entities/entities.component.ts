import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Inject,
  OnInit,
} from "@angular/core";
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
  globalPermissions = []
  constructor(
    public dialogRef: MatDialogRef<EntitiesComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private modelService: BaseModelService,
    private dialog: MatDialog,
    private cd: ChangeDetectorRef
  ) {}

  fillLists(): void {
    this.isLoading = true;

    this.globalPermissions  = PERMISSIONS.filter(x => x.DefaultPermissionId == null)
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
                  Id : per.Id,
                  Name: per.Name,
                  Value: this.permissionInheritence(per),
                  Description: per.Description,
                  Exclusive: per.Exclusive,
                  Disabled: false,
                };
              }),
              AdvancedConfiguration: true,
              FullAccess : false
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

  /**
   * Permissions constraints
   * @param ev : MatSlideToggle change event
   * @param e : Selected Entity
   */
  permissionsConstraints(ev, e: any): void {
    const pers = e.Permissions.filter((x) => x.Value);
    if (pers.length > 0) {
      if (pers.lenght == 4) {
        //Full Access Case
        e.AdvancedConfiguration = false;
      }
      if (pers.length == 1) {
        if (e.Permissions.find((x) => x.Name == "Read").Value) {
          e.AdvancedConfiguration = false;
        } else {
          e.Permissions.find((x) => x.Name == "Read").Value = true;
          if (e.Permissions.find((x) => x.Name == "Delete").Value) {
            //Delete alone Case
            e.AdvancedConfiguration = false;
          }else{
            e.AdvancedConfiguration = true;

          }
        }
      } else {
        e.AdvancedConfiguration = true;
        e.Permissions.find((x) => x.Name == "Read").Value = true;
      }
    } else {
      //no permissions is checked case
      e.AdvancedConfiguration = false;
    }
    this.cd.detectChanges();
  }

  /**
   * Entity FullAccess/NoAccess state toggle
   * @param ev : matSlideToggle change event
   * @param model : Selected Entity
   */
  fullAccessToggle(ev , model) : void {
    model.FullAccess = ev.checked;
    model.Permissions.map(x => {
      x.Value = ev.checked
    })
    model.AdvancedConfiguration = false
  }

  /**
   * Toggle all entities selected permission state
   * @param ev : matSlideToggle change event
   * @param per : Selected Permission
   */
  verticalToggle(ev , per) : void {
    this.models.map(x => {
      x.Permissions.find(p => p.Id == per.Id).Value = ev.checked;
      this.permissionsConstraints(ev, x)
    })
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
