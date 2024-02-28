import { Component, OnInit, Inject, Input } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-psw-pdf-dialog",
  templateUrl: "./psw-pdf-dialog.component.html",
  styleUrls: ["./psw-pdf-dialog.component.scss"],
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
  }
}
