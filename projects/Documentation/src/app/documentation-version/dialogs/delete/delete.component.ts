import { Component, Inject, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { VersionService } from "../../service/version.service";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _categoryService: VersionService
  ) {}

  ngOnInit() {}

  delete() {
    this._categoryService.Delete(this.data.element.Id).subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
          message: "Elément supprimé avec succès",
        });
      },
      (err) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Error,
          message: "Erreur lors de la suppression",
        });
      }
    );
  }

  onNoClick(): void {
    this.dialogRef.close(null);
  }
}
