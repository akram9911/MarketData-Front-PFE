import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { BasicService, IndexationsService } from "../../../services/basic.service";
import { BasicServiceFactory, BasicTypes } from "../../../services/basic-factory";
import { DialogResponse, DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { IndexationTenorService } from "../../../../IndexationTenor/services/indexationTenor.service";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  _basicService: BasicService;
  basicTypes = BasicTypes;
  errors;
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _basicFactory: BasicServiceFactory,
    private _indexationService : IndexationsService,
    private _indexationTenorService : IndexationTenorService
  ) {}

  ngOnInit() {
    this._basicService = this._basicFactory.Get(this.data.type);
  }

  delete() {
    if (this.data.type === this.basicTypes.Indexations) {
      this._indexationTenorService.Delete(this.data.id).subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
            message: "Elément supprimé avec succès",
          });
        },
        (err) => {
          this.errors = err;
        }
      );
      this._indexationService.Delete(this.data.id).subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
            message: "Elément supprimé avec succès",
          });
        },
        (err) => {
          this.errors = err;
        }
      );
    }
    else
    {
      this._basicService.Delete(this.data.id).subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
            message: "Elément supprimé avec succès",
          });
        },
        (err) => {
          this.errors = err;
        }
      );
    }
  }

  onNoClick(): void {
    this.dialogRef.close(null);
  }
}
