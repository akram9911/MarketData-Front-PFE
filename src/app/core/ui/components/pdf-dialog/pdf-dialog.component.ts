import { Component, OnInit, Inject, Input } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

@Component({
  selector: "app-pdf-dialog",
  templateUrl: "./pdf-dialog.component.html",
  styleUrls: ["./pdf-dialog.component.scss"],
})
export class PdfDialogComponent implements OnInit {
  filename: string = null;
  // filenames = [
  //   "assets/pdfs/referential_addin.pdf",
  //   "assets/pdfs/market_addin.pdf",
  //   "assets/pdfs/pricing_addin.pdf",
  //   "assets/pdfs/deals_addin.pdf",
  // ]

  constructor(
    public dialogRef: MatDialogRef<PdfDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit() {
    this.filename = this.data;
    console.log(this.filename);
  }
}
