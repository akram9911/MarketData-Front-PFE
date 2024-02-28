import { Component, OnInit, Inject } from "@angular/core";
import { CruveSourceApiService } from "../../../services/cruve-source-api.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _curveService: CruveSourceApiService
  ) {}

  ngOnInit() {}

  delete() {
    this._curveService.Delete(this.data.element.ID).subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
          message: "Element restoré avec succès",
        });
      },
      (err) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Error,
          message: err,
        });
      }
    );
  }

  onNoClick() {
    this.dialogRef.close();
  }
}
