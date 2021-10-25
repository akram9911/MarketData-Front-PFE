import { Component, Inject, OnInit } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { BondSearchCriteria } from "projects/ReferentialData/src/app/entities/models/bond-search-criteria.model";
import { BondPricingSearchCriteria } from "../../models/bond-pricer-criteria.model";
import { BondPricerService } from "../../services/bond-pricer.service";

@Component({
  selector: "app-bond-price-details",
  templateUrl: "./bond-price-details.component.html",
  styleUrls: ["./bond-price-details.component.scss"],
})
export class BondPriceDetailsComponent implements OnInit {


  constructor(
    public dialogRef: MatDialogRef<BondPriceDetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private pricerService: BondPricerService
  ) {}

  ngOnInit(): void {
    this.getPriceDetails();
  }

  getPriceDetails(): void {
    const criteria = new BondPricingSearchCriteria();
    criteria.isin = this.data.isin;
    criteria.pricingDate = this.data.element.PricingDate;
    criteria.curveType = this.data.curveType;
    this.pricerService.getBondPrice(criteria).subscribe((res) => {
      console.log(res);
    });
  }
}
