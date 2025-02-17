import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef as MatDialogRef, MAT_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/dialog";
import { NotificationRecipientService } from "../../../services/notification-recipient.service";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _requiredFieldsService: NotificationRecipientService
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
