import { Component, Inject, OnInit } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { ExtractPathFromProjectName } from "src/app/core/helpers/project-paths";
import { AuditLabelService } from "src/app/core/resolvers/audit-resolver.resolver";
import { environment } from "src/environments/environment";

@Component({
  selector: "app-properties",
  templateUrl: "./properties.component.html",
  styleUrls: ["./properties.component.scss"],
})
export class PropertiesComponent implements OnInit {
  isLoading = true;
  props = [];
  constructor(
    public dialogRef: MatDialogRef<PropertiesComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private propService: AuditLabelService
  ) {}

  ngOnInit(): void {
    this.fillLists();
  }

  fillLists(): void {
    this.isLoading = true;
    this.propService
      .GetAll(
        environment.BASE_URL +
          `${ExtractPathFromProjectName(
            this.data.ProjectName
          )}api/v1/Configs/Properties?entity=${this.data.EntityName}`
      )
      .subscribe(
        (res) => {
          this.props = res.map((x) => {
            return {
              Property: x,
              Permissions: [
                { Name: "Update", Value: false },
                { Name: "Delete", Value: false },
                { Name: "ReadOnly", Value: false },
              ],
            };
          });
          this.isLoading = false;
        },
        (err) => {
          this.isLoading = false;
          this.props = [];
        }
      );
  }

  onNoClick(): void {
    this.dialogRef.close(null);
  }
}
