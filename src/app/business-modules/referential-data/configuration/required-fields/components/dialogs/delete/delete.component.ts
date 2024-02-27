import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { RequiredFieldsService } from "../../../services/required-fields.service";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _requiredFieldsService: RequiredFieldsService
  ) {}

  ngOnInit() {}

  delete() {
    this._requiredFieldsService.Delete(this.data.ID).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        this.dialogRef.close(-1);
      }
    );
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
