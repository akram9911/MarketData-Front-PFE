import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { Equity } from "../../models/equity.model";
import { EquityService } from "../../services/equity.service";
import { HomeService } from "../../../home/services/home.service";
import {
  DealHubType,
  DealService,
} from "../../../deals-hub/services/deal.service";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  selectedEquity: Equity;
  errors;
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _EquityService: EquityService,
    private _homeService: HomeService,
    private dealService: DealService
  ) {}

  ngOnInit() {
    if (this.data.source == "dealHub") {
      this.dealService
        .GetById(this.data.element.ID, DealHubType.Equity)
        .subscribe(
          (res) => {
            this.selectedEquity = res;
          },
          (err) => {
            // TODO
            this.errors = err;
          }
        );
    } else if (this.data.element.KplusId != undefined) {
      this._homeService
        .GetByKplusId(this.data.element.KplusId, "EquityDeal")
        .subscribe(
          (res) => {
            this.selectedEquity = res;
          },
          (err) => {}
        );
    } else {
      this._EquityService.GetById(this.data.element.ID).subscribe(
        (res) => {
          this.selectedEquity = res;
        },
        (err) => {
          // TODO
        }
      );
    }
  }
  onNoClick(): void {
    this.dialogRef.close();
  }
}
