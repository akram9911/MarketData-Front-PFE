import { Component, OnInit, Inject } from "@angular/core";
import { Project } from "../../models/project.model";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ProjectService } from "../../services/project.service";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  // the new model to be added
  d: Project = null;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _projectService: ProjectService
  ) {}

  ngOnInit() {
    this.d = new Project();
  }

  onNoClick() {
    this.dialogRef.close();
  }

  submit() {
    this._projectService.Add(this.d).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        this.dialogRef.close(0);
      }
    );
  }
}
