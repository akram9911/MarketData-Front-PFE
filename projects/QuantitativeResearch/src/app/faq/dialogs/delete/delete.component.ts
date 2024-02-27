import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { FaqService } from "../../services/faq.service";
import { Faq } from "../../models/faq.model";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  d: Faq;
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _faqService: FaqService
  ) {}

  ngOnInit() {
    this._faqService.GetById(this.data.element.ID).subscribe((res) => {
      this.d = res;
    });
  }

  Delete() {
    this._faqService.Delete(this.d.ID).subscribe(
      (x) => {
        this.dialogRef.close(1);
      },
      (err) => {
        console.log(err);
        this.dialogRef.close(0);
      }
    );
  }

  onNoClick() {
    this.dialogRef.close();
  }
}
