import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ProjectTypeService } from "../../services/projectType.service";
import { ProjectType } from "../../models/projectType.model";
import { ProjectService } from "../../../category/services/project.service";
import { Project } from "../../../category/models/project.model";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  projectType: ProjectType;
  projects: Project[] = [];
  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _projectTypeService: ProjectTypeService,
    private _projectService: ProjectService
  ) {}

  ngOnInit() {
    this.projectType = new ProjectType();
    this._projectTypeService.GetById(this.data.element.ID).subscribe((res) => {
      this.projectType = res;
    });
    this._projectService.GetAll().subscribe((res) => {
      this.projects = res;
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  submit(): void {
    this._projectTypeService
      .Update(this.projectType.ID, this.projectType)
      .subscribe(
        (res) => {
          this.dialogRef.close(1);
        },
        (err) => {
          console.log(err);
          this.dialogRef.close(0);
        }
      );
  }
}
