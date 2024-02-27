import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { BondService } from "../../services/bond.service";
import { Bond } from "../../models/bond.model";
import { HomeService } from "../../../home/services/home.service";
import { Validation } from "../../../common/validation.model";
import { DealService } from "../../../deals-hub/services/deal.service";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  selectedBond: Bond;
  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _bondService: BondService,
    private dealHubService: DealService,
    private _homeService: HomeService
  ) {}

  ngOnInit() {
    if (this.data.source == "home") {
      this._homeService
        .GetByKplusId(this.data.element.KplusId, "BondDeal")
        .subscribe(
          (res) => {
            this.selectedBond = res;
          },
          (err) => {}
        );
    } else if (this.data.source == "dealHub") {
      this.dealHubService
        .GetById(this.data.element.ID, this.data.instrument)
        .subscribe(
          (res) => {
            this.selectedBond = res;
          },
          (err) => {
            // TODO
          }
        );
    } else {
      this._bondService.GetById(this.data.element.ID).subscribe(
        (res) => {
          this.selectedBond = res;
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
