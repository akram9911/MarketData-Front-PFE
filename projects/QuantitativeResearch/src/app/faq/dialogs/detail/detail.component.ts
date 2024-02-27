import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { FaqService } from "../../services/faq.service";
import { Faq } from "../../models/faq.model";

@Component({
  selector: "app-detail",
  templateUrl: "./detail.component.html",
  styleUrls: ["./detail.component.scss"],
})
export class DetailComponent implements OnInit {
  d: Faq = new Faq();

  constructor(
    public dialogRef: MatDialogRef<DetailComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _faqService: FaqService
  ) {}

  ngOnInit() {
    this._faqService.GetById(this.data.element.ID).subscribe((res) => {
      this.d = res;
    });
  }

  onNoClick() {
    this.dialogRef.close();
  }
}
