import { Component, Inject, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-details-instrument",
  templateUrl: "./details-instrument.component.html",
  styleUrls: ["./details-instrument.component.scss"],
})
export class DetailsInstrumentComponent implements OnInit {
  isSwapInstrument = false;
  isBondInstrument = false;
  isFxforwardInstrument = false;
  instrumentConfig = null;
  constructor(
    public dialogRef: MatDialogRef<DetailsInstrumentComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.instrumentConfig = this.data?.instrument.ID;
    if (this.data.instrument.Instrument === "BondDeal") {
      this.isSwapInstrument = false;
      this.isBondInstrument = true;
      this.isFxforwardInstrument = false;
    } else if (this.data.instrument.Instrument === "SwapDeal") {
      this.isSwapInstrument = true;
      this.isBondInstrument = false;
      this.isFxforwardInstrument = false;
    } else {
      this.isFxforwardInstrument = true;
      this.isBondInstrument = false;
      this.isSwapInstrument = false;
    }
  }
}
