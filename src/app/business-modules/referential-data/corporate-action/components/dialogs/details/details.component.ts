import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { CorporateActionService } from "../../../services/corporate-action.service";
import { CorporateAction } from "../../../models/corporate-action.model";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  detailedCorpAction: CorporateAction = null;

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: CorporateAction,
    private _corpService: CorporateActionService
  ) {}

  ngOnInit() {
    this._corpService.GetById(this.data.ID).subscribe((res) => {
      this.detailedCorpAction = res;
    });
  }

  onNoClick() {
    this.dialogRef.close();
  }
}
