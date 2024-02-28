import { Component, OnInit, Inject } from "@angular/core";
import { EmergencyLevel } from "../../models/emergencylevel.model";
import { EmergencyLevelService } from "../../services/emergency-level.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  // the new model to be added
  d: EmergencyLevel = null;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _elService: EmergencyLevelService
  ) {}

  ngOnInit() {
    this.d = new EmergencyLevel();
  }

  onNoClick() {
    this.dialogRef.close();
  }

  submit() {
    this._elService.Add(this.d).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        this.dialogRef.close(0);
      }
    );
  }
}
