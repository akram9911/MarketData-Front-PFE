import { Component, OnInit, Inject } from "@angular/core";
import { RequestTypeService } from "../../services/requestType.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _trService: RequestTypeService
  ) {}

  ngOnInit() {}

  Delete() {
    this._trService.Delete(this.data.element.ID).subscribe(
      (res) => {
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
