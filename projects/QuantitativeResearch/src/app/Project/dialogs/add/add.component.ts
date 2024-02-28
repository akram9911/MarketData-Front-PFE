import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ProjectTypeService } from "../../services/projectType.service";
import { ProjectType } from "../../models/projectType.model";
import { Project } from "../../../category/models/project.model";
import { ProjectService } from "../../../category/services/project.service";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  // the new model to be added
  d: ProjectType = null;
  projects: Project[] = [];

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _projectTypeService: ProjectTypeService,
    private _projectService: ProjectService
  ) {}

  ngOnInit() {
    this.d = new ProjectType();
    this._projectService.GetAll().subscribe((res) => {
      this.projects = res;
    });
  }

  onNoClick() {
    this.dialogRef.close();
  }

  submit() {
    this._projectTypeService.Add(this.d).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        this.dialogRef.close(0);
      }
    );
  }
}
