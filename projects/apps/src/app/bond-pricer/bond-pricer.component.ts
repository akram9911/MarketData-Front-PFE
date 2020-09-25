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
          //this.fillChartData(this.bondPricing.Sensibilities);
          this.isLoadingResults = false;
        },
        (err) => {
          this.bondPricing = null;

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
          //this.fillChartData(this.bondPricing.Sensibilities);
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

  fillChartData(sensitivities): void {
    this.sensitivitiesChartData = [];
    let series = [];
    Object.keys(sensitivities).map((key) => {
      series.push({ name: key, value: sensitivities[key] });
    });
    this.sensitivitiesChartData = [{ name: "Senstivities", series }];
  }

  sensitivitiesChartData: any[] = [];

  // options
  showXAxis = true;
  showYAxis = true;
  gradient = false;
  showLegend = true;
  showXAxisLabel = true;
  xAxisLabel = "Sensitivities";
  showYAxisLabel = true;
  yAxisLabel = "Value";

  colorScheme = {
    domain: ["#5AA454", "#A10A28", "#C7B42C", "#AAAAAA"],
  };
}
