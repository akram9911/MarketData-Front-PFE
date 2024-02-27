import { Component, Inject, OnInit } from "@angular/core";
import {
  MatLegacyDialog as MatDialog,
  MatLegacyDialogRef as MatDialogRef,
  MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA,
} from "@angular/material/legacy-dialog";
import { BondService } from "projects/Deals/src/app/bonds/services/bond.service";
import { FxForwardService } from "projects/Deals/src/app/fxforwards/services/fxforward.service";
import { SwapDealService } from "projects/Deals/src/app/swaps/services/swap.service";

import { DetailsComponent as BondDealDetail } from "projects/Deals/src/app/bonds/dialogs/details/details.component";
import { DetailsComponent as SwapDealDetail } from "projects/Deals/src/app/swaps/dialogs/details/details.component";
import { DetailsComponent as FxForwardDealDetail } from "projects/Deals/src/app/fxforwards/dialogs/details/details.component";

@Component({
  selector: "app-deals-listing",
  templateUrl: "./deals-listing.component.html",
  styleUrls: ["./deals-listing.component.scss"],
})
export class DealsListingComponent implements OnInit {
  deals;
  loading = false;
  displayColumns = [];
  isEmptyResults = false;
  constructor(
    public dialogRef: MatDialogRef<DealsListingComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private bondDealService: BondService,
    private swapDealService: SwapDealService,
    private fxForwardDealService: FxForwardService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getDeals();
  }

  getDeals() {
    this.loading = true;
    switch (this.data.instrument) {
      case "BondDeal":
        this.displayColumns = [
          "BondDealKPLUSID",
          "BondISIN",
          "Quantity",
          "Price",
          "ValueDate",
          "TradeDate",
          "DealStatus.ShortName",
          "Operations",
        ];
        this.bondDealService
          .SearchByIds({
            BondDealKPLUSID: this.data.deals.map((x) => x.ExternalID),
          })
          .subscribe(
            (res) => {
              this.deals = res;
              this.loading = false;
            },
            (err) => this.errCallback()
          );
        break;
      case "SwapDeal":
        this.displayColumns = [
          "KPLUSDealId",
          "TradeDate",
          "ValueDate",
          "DealStatus.ShortName",
          "Operations",
        ];
        this.swapDealService
          .SearchByIds({
            KPLUSDealId: this.data.deals.map((x) => x.ExternalID),
          })
          .subscribe(
            (res) => {
              this.deals = res;
              this.loading = false;
            },
            (err) => this.errCallback()
          );
        break;
      case "FxForwardDeal":
        this.displayColumns = [
          "ForwardDealKPLUSID",
          "SpotRate",
          "AmountCcy1",
          "ValueDate",
          "TradeDate",
        ];
        this.fxForwardDealService
          .SearchByIds({
            KPLUSDealId: this.data.deals.map((x) => x.ExternalID),
          })
          .subscribe(
            (res) => {
              this.deals = res;
              this.loading = false;
            },
            (err) => this.errCallback()
          );
        break;
      default:
        this.deals = [];
        break;
    }
  }

  Details(element): void {
    const dialogData = {
      data: {
        element,
      },
      width: "80%",
      height: "80%",
    };
    switch (this.data.instrument) {
      case "BondDeal":
        this.dialog.open(BondDealDetail, dialogData);
        break;
      case "SwapDeal":
        this.dialog.open(SwapDealDetail, dialogData);
        break;
      case "FxForwardDeal":
        this.dialog.open(FxForwardDealDetail, dialogData);
        break;
    }
  }

  errCallback() {
    this.deals = [];
    this.loading = false;
    this.isEmptyResults = true;
  }
}
