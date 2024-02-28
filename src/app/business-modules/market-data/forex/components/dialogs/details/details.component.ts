import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { IntradayService } from "../../../../common/services/intraday.service";
import { EndOfDayService } from "../../../../common/services/endofday.service";
import { InternalForexType } from "../../../../common/enums.enum";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  selectedEntity: any;
  errors;
  internalForexType = InternalForexType;

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _intraService: IntradayService,
    private _endService: EndOfDayService
  ) {}

  ngOnInit() {
    if (this.data.instrumentTemplate == "IntraDay") {
      this._intraService.GetById(this.data.element.ID).subscribe(
        (res) => {
          this.selectedEntity = res;
        },
        (err) => {
          this.errors = err;
        }
      );
    } else {
      this._endService.GetById(this.data.element.ID).subscribe(
        (res) => {
          this.selectedEntity = res;
        },
        (err) => {
          this.errors = err;
        }
      );
    }
  }
}
