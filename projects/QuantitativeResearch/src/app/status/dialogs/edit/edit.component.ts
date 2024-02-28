import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ProjectService } from "../../../category/services/project.service";
import { Project } from "../../../category/models/project.model";
import { Status } from "../../models/status.model";
import { StatusService } from "../../services/status.service";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  status: Status;
  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _statuservice: StatusService
  ) {}

  ngOnInit() {
    this.status = new Status();
    this._statuservice.GetById(this.data.element.ID).subscribe((res) => {
      this.status = res;
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  submit(): void {
    this._statuservice.Update(this.status.ID, this.status).subscribe(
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
