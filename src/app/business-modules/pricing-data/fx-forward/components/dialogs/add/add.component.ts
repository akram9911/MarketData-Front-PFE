import { Component, OnInit, Inject } from "@angular/core";
import { FxforwardService } from "../../../services/fxforward.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { FXForward } from "../../../models/fxforward.model";
import { CurrencyMap, Currency } from "../../../../common/enums/currency.enum";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  currenciesMap = CurrencyMap;
  currencies = Currency;
  // the new model to be added
  ff = null;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _ffservice: FxforwardService
  ) {}

  ngOnInit() {
    this.ff = new FXForward();
  }

  onNoClick() {
    this.dialogRef.close();
  }

  submit() {
    this._ffservice.Add(this.ff).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        this.dialogRef.close(0);
      }
    );
  }
}
