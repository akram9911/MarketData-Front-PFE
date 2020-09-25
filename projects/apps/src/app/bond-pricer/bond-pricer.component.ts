import { Component, OnInit } from "@angular/core";
import { MatTableDataSource } from "@angular/material";
import { Bond } from "projects/ReferentialData/src/app/bonds/models/bond.model";
import { BondService } from "projects/ReferentialData/src/app/bonds/services/bond.service";
import { BondSearchCriteria } from "projects/ReferentialData/src/app/entities/models/bond-search-criteria.model";
import { LONGDATE, SHORTDATE } from "src/app/core/common/helpers/helpers";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import {
  BondPricerCurveType,
  BondPricerCurveTypeMap,
  BondPricingSearchCriteria,
} from "./models/bond-pricer-criteria.model";
import { BondPricing } from "./models/bond-pricing.model";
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

  bondPricing: BondPricing;

  paramsError = false;

  bondPricingDate

  error

  constructor(
    private bondService: BondService,
    private pricingService: PricerService,
    private sss: SidebarStateService
  ) {}

  ngOnInit(): void {
    this.sss.setIsNavDisabled(false);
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
    this.error = null
    this.paramsError = false
    this.criteria.pricingDate = LONGDATE(this.bondPricingDate);
    if (
      this.criteria.curveType != null &&
      this.criteria.yieldToMaturity == null
    ) {
      this.pricingService.getBondPricingCurveType(this.criteria).subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.bondPricing = res;
          this.generateGraphData(this.bondPricing.Sensibilities, this.bondPricing.Time);
          this.isLoadingResults = false;
        },
        (err) => {
          this.bondPricing = null;
          this.error = err.Message
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    } else if (
      this.criteria.curveType == null &&
      this.criteria.yieldToMaturity != null
    ) {
      this.pricingService.getBondPricingYield(this.criteria).subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.bondPricing = new BondPricing();
          this.bondPricing.Price = res;
          this.generateGraphData(this.bondPricing.Sensibilities, this.bondPricing.Time);
          this.isLoadingResults = false;
        },
        (err) => {
          this.bondPricing = null;

          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    }else{
      this.paramsError = true
    }
  }

  generateGraphData(data, time) {
    let sensibilitiesData = [];
    Object.keys(data).map((key) => {
      sensibilitiesData.push({
        name: key,
        value : data[key],
      })
    });
    sensibilitiesData.push({name : "Time", value :time})



    this.series = sensibilitiesData

  }

  xAxis = true;
  yAxis = true;
  timeline = false;
  xAxisTicks = [];
  series: any[] = [];

  colorScheme = {
    domain: ["#5AA454", "#A10A28", "#C7B42C", "#AAAAAA"],
  };
}
