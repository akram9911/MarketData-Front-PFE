import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { BasicService } from "../../services/basic.service";
import { BasicServiceFactory } from "../../services/basic-factory";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  _basicService: BasicService;
  errors;
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _basicFactory: BasicServiceFactory
  ) {}

  ngOnInit() {
    this._basicService = this._basicFactory.Get(this.data.type);
  }

  delete() {
    this._basicService.Delete(this.data.element.ID).subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
          message: "Elément supprimé avec succès",
        });
      },
      (err) => {
        this.errors = err;
        // this.dialogRef.close({
        //   status : DialogResponseStatus.Error,
        //   message : err.Message
        // })
      }
    );
  }

  onNoClick(): void {
    this.dialogRef.close(null);
  }
}
