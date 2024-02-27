import { Component, OnInit, Inject } from "@angular/core";
import { RequestTypeService } from "../../services/requestType.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { RequestType } from "../../models/requestType.model";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  typeRequest: RequestType;
  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _trService: RequestTypeService
  ) {}

  ngOnInit() {
    this.typeRequest = new RequestType();
    this._trService.GetById(this.data.element.ID).subscribe((res) => {
      this.typeRequest = res;
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  submit() {
    this._trService.Update(this.typeRequest.ID, this.typeRequest).subscribe(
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
