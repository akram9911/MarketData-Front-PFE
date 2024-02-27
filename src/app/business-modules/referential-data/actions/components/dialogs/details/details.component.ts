import { Component, OnInit, Inject } from "@angular/core";
import { EquityService } from "../../../services/equity.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { Equity } from "../../../models/equity.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent extends TerminateComponent implements OnInit {
  detailedAction: Equity;

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _equityService: EquityService
  ) {
    super();
  }

  ngOnInit() {
    this.detailedAction = new Equity();
    this._equityService
      .GetById(this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.detailedAction = res;
      });
  }

  onNoClick() {
    this.dialogRef.close();
  }
}
