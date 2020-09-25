import { Component, OnInit } from "@angular/core";
import { Bond } from "projects/ReferentialData/src/app/bonds/models/bond.model";
import { BondService } from "projects/ReferentialData/src/app/bonds/services/bond.service";
import { BondSearchCriteria } from "projects/ReferentialData/src/app/entities/models/bond-search-criteria.model";
import { LONGDATE } from "src/app/core/common/helpers/helpers";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import {
  BondPricingSearchCriteria,
  BondPricerCurveTypeMap,
} from "../bond-pricer/models/bond-pricer-criteria.model";
import { BondPricing } from "../bond-pricer/models/bond-pricing.model";
import { PricerService } from "../bond-pricer/services/pricer.service";

@Component({
  selector: "app-bond-price-evolution",
  templateUrl: "./bond-price-evolution.component.html",
  styleUrls: ["./bond-price-evolution.component.scss"],
})
export class BondPriceEvolutionComponent implements OnInit {
  isLoadingResults: boolean = false;
  isEmptyResults: boolean = false;
  expanded: boolean = true;

  criteria: BondPricingSearchCriteria;
  bonds: Bond[] = [];
  curves = BondPricerCurveTypeMap;

  bondPriceEvolution: any;

  paramsError = false;

  bondPricingDateStart;
  bondPricingDateEnd;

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
    this.paramsError = false;
    this.criteria.pricingDateStart = LONGDATE(this.bondPricingDateStart);
    this.criteria.pricingDateEnd = LONGDATE(this.bondPricingDateEnd);

    this.pricingService.getBondPriceEvolution(this.criteria).subscribe(
      (res) => {
        this.isEmptyResults = false;
        this.bondPriceEvolution = res;
        //this.fillChartData(this.bondPricing.Sensibilities);
        this.isLoadingResults = false;
      },
      (err) => {
        this.bondPriceEvolution = null;

        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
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
