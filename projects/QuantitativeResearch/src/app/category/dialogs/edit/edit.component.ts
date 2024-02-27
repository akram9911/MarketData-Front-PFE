import { Component, OnInit, Inject } from "@angular/core";
import { Project } from "../../models/project.model";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ProjectService } from "../../services/project.service";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  project: Project;
  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _projectService: ProjectService
  ) {}

  ngOnInit() {
    this.project = new Project();
    this._projectService.GetById(this.data.element.ID).subscribe((res) => {
      this.project = res;
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  submit(): void {
    this._projectService.Update(this.project.ID, this.project).subscribe(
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
