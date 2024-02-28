import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { RequestType } from "../../models/requestType.model";
import { RequestTypeService } from "../../services/requestType.service";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  // the new model to be added
  d: RequestType = null;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _trService: RequestTypeService
  ) {}

  ngOnInit() {
    this.d = new RequestType();
  }

  onNoClick() {
    this.dialogRef.close();
  }

  submit() {
    this.d.DisplayName = this.d.Name;
    this._trService.Add(this.d).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        this.dialogRef.close(0);
      }
    );
  }
}
