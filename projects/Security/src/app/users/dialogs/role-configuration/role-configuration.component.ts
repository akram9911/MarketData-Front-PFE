import { Component, Inject, OnInit } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { ClaimProjectService } from "../../../claims/services/claim.service";
import { ROLE_PROJECTS } from "../../../common/data/role-projects";

@Component({
  selector: "app-role-configuration",
  templateUrl: "./role-configuration.component.html",
  styleUrls: ["./role-configuration.component.scss"],
})
export class RoleConfigurationComponent implements OnInit {
  projects = [];
  selectedProject;

  configuredProjects = [];
  errors;
  constructor(
    private projectService: ClaimProjectService,
    private snackbar: MatSnackBar,
    public dialogRef: MatDialogRef<RoleConfigurationComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.fillLists();
  }

  fillLists(): void {
    this.projectService.getAll().subscribe(
      (res) => {
        this.projects = res;
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  affectNewProject(): void {
    if (
      this.configuredProjects.find(
        (x) => x.Project.Name == this.selectedProject.Name
      ) == null
    ) {
      this.configuredProjects.push({
        Project: this.selectedProject,
        Roles: ROLE_PROJECTS.filter(
          (x) => x.ProjectId == this.selectedProject.Id
        ).map((x) => {
          return {
            Id: x.Id,
            RoleName: x.Role.Name,
            Project: this.selectedProject,
            Value: false,
          };
        }),
      });
    } else {
      this.snackbar.open(
        "The selected project already exists in the configured projects list for this user.",
        "Ok",
        {
          duration: 5000,
        }
      );
    }
  }

  deleteRoleProject(idx: number): void {
    this.configuredProjects.splice(idx, 1);
  }


  onNoClick(): void {
    this.dialogRef.close();
  }
}
