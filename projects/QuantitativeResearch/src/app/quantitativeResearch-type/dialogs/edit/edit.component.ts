import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { QuantitativeResearchTypeService } from "../../services/quantitativeResearchType.service";
import { QuantitativeResearchType } from "../../models/quantitativeResearchType.model";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  qrType: QuantitativeResearchType;
  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _qrTypeService: QuantitativeResearchTypeService
  ) {}

  ngOnInit() {
    this.qrType = new QuantitativeResearchType();
    this._qrTypeService.GetById(this.data.element.ID).subscribe((res) => {
      this.qrType = res;
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  submit(): void {
    this._qrTypeService.Update(this.qrType.ID, this.qrType).subscribe(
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
