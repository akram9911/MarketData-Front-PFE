import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { QuantitativeResearchType } from "../../models/quantitativeResearchType.model";
import { QuantitativeResearchTypeService } from "../../services/quantitativeResearchType.service";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  qrType: QuantitativeResearchType;
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _qrTypeService: QuantitativeResearchTypeService
  ) {}

  ngOnInit() {
    this._qrTypeService.GetById(this.data.element.ID).subscribe((res) => {
      this.qrType = res;
    });
  }

  Delete() {
    this._qrTypeService.Delete(this.qrType.ID).subscribe(
      (x) => {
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
