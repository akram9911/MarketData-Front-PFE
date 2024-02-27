import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { NOTIFICATION_DELETED_ELEMENT } from "../../../helpers/notification-messages";
import {
  DialogResponse,
  DialogResponseStatus,
} from "../../../models/dialog-response.model";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {}

  delete() {
    this.data.service.Delete(this.data.id).subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
          message: NOTIFICATION_DELETED_ELEMENT,
        } as DialogResponse);
      },
      (err) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Error,
          message: err,
        } as DialogResponse);
      }
    );
  }

  onNoClick() {
    this.dialogRef.close();
  }
}
