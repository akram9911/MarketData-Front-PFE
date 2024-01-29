import { Component, OnInit, Inject } from "@angular/core";
import { FXForward } from "../../../models/fxforward.model";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { CurrencyMap } from "../../../../components/common/enums/currency.enum";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  currenciesMap = CurrencyMap;

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit() {}
  onNoClick(): void {
    this.dialogRef.close();
  }
}
