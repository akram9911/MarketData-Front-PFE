import { Component, OnInit } from "@angular/core";
import { MatTableDataSource } from "@angular/material";
import { Bond } from "projects/ReferentialData/src/app/bonds/models/bond.model";
import { BondService } from "projects/ReferentialData/src/app/bonds/services/bond.service";
import { BondSearchCriteria } from "projects/ReferentialData/src/app/entities/models/bond-search-criteria.model";
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import {
  BondPricerCurveType,
  BondPricerCurveTypeMap,
  BondPricingSearchCriteria,
} from "./models/bond-pricer-criteria.model";
import { PricerService } from "./services/pricer.service";

@Component({
  selector: "app-bond-pricer",
  templateUrl: "./bond-pricer.component.html",
  styleUrls: ["./bond-pricer.component.scss"],
})
export class BondPricerComponent implements OnInit {
  isLoadingResults: boolean = false;
  isEmptyResults: boolean = false;
  expanded: boolean = true;

  criteria: BondPricingSearchCriteria;
  bonds: Bond[] = [];
  curves = BondPricerCurveTypeMap;

  listData: MatTableDataSource<any>;
  displayedColumns: string[] = ["Price", "Sensibilities", "Time"];

  constructor(
    private bondService: BondService,
    private pricingService: PricerService,
    private sss : SidebarStateService
  ) {}

  ngOnInit(): void {
    this.fillLists();
    this.criteria = new BondPricingSearchCriteria();
  }

  fillLists(): void {
    let validCriteria = new BondSearchCriteria();
    validCriteria.IsValid = true;
    this.bondService.Search(validCriteria, 1, 25).subscribe((res) => {
      this.bonds = res;
    });
  }

  getPrices(): void {
    if (this.criteria.curveType === BondPricerCurveType.TenorCurve) {
      this.displayedColumns = ["Price", "Sensibilities", "Time"];
    } else {
      this.displayedColumns = ["PriceT", "TimeT"];
    }
    this.pricingService.getBondPricing(this.criteria).subscribe(
      (res) => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource(res);
        this.isLoadingResults = false;
      },
      (err) => {
        this.listData = new MatTableDataSource([]);
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
  }
}
