import { Component, Inject, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { AttachmentService } from "../../services/attachment.service";

@Component({
  selector: "app-delete-attachment",
  templateUrl: "./delete-attachment.component.html",
  styleUrls: ["./delete-attachment.component.scss"],
})
export class DeleteAttachmentComponent implements OnInit {
  constructor(
    public dialogRef: MatDialogRef<DeleteAttachmentComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private attachmentService: AttachmentService
  ) {}
  ngOnInit(): void {}

  delete() {
    this.attachmentService.Delete(this.data.attachmentId).subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
          message: "Attachment supprimé avec succès",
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
    this.dialogRef.close({
      status: DialogResponseStatus.Cancel,
      message: "Dialog Closed",
    });
  }
}
