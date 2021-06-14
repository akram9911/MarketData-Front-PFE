import { Component, Inject, OnInit } from "@angular/core";
import {
  MatDialog,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from "@angular/material/dialog";
import { ExtractPathFromProjectName } from "src/app/core/helpers/project-paths";
import { BaseModelService } from "src/app/core/ui/components/label-config/services/model.service";
import { environment } from "src/environments/environment";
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
              Permissions: [
                { Name: "Update", Value: false },
                { Name: "Delete", Value: false },
                { Name: "ReadOnly", Value: false },
                { Name: "Full Access", Value: false },
                { Name: "Can Execute", Value: false },
              ],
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
