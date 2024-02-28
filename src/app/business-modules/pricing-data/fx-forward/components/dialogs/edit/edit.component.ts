import { Component, OnInit, Inject } from "@angular/core";
import { FxforwardService } from "../../../services/fxforward.service";
import { MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA, MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
import { CurrencyMap } from "../../../../common/enums/currency.enum";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  currenciesMap = CurrencyMap;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _ffservicemad: FxforwardService
  ) {}

  ngOnInit() {}

  onNoClick(): void {
    this.dialogRef.close();
  }

  submit() {
    this._ffservicemad.Update(this.data.element.ID, this.data).subscribe();
  }
}
