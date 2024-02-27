import { Component, OnInit, Inject } from "@angular/core";
import { EmergencyLevelService } from "../../services/emergency-level.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { EmergencyLevel } from "../../models/emergencylevel.model";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  emergencyLevel: EmergencyLevel;
  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _elService: EmergencyLevelService
  ) {}

  ngOnInit() {
    this.emergencyLevel = new EmergencyLevel();
    this._elService.GetById(this.data.element.ID).subscribe((res) => {
      this.emergencyLevel = res;
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  submit() {
    this._elService
      .Update(this.emergencyLevel.ID, this.emergencyLevel)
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
