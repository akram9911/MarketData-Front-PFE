import { Component, OnInit, Inject } from "@angular/core";
import { Project } from "../../models/project.model";
import { MatDialogRef as MatDialogRef, MAT_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/dialog";
import { ProjectService } from "../../services/project.service";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  project: Project;
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _projectService: ProjectService
  ) {}

  ngOnInit() {
    this._projectService.GetById(this.data.element.ID).subscribe((res) => {
      this.project = res;
    });
  }

  Delete() {
    this._projectService.Delete(this.project.ID).subscribe(
      (x) => {
        this.dialogRef.close(1);
      },
      (err) => {
        console.log(err);
        this.dialogRef.close(0);
      }
    );
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
