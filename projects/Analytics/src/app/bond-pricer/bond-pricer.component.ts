import { Component, OnInit } from "@angular/core";
import { MatTableDataSource } from "@angular/material";
import { Router } from "@angular/router";
import { BondCashFlows } from "projects/ReferentialData/src/app/bonds/models/bond-cashflow.model";
import { Bond } from "projects/ReferentialData/src/app/bonds/models/bond.model";
import { BondService } from "projects/ReferentialData/src/app/bonds/services/bond.service";
import { BondSearchCriteria } from "projects/ReferentialData/src/app/entities/models/bond-search-criteria.model";
import { LONGDATE, SHORTDATE } from "src/app/core/common/helpers/helpers";
import { GraphHelpers } from "src/app/core/graphs/graph-helpers";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { SELECTEDISINS } from "../bond-price-evolution/bond-price-evolution.component";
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
  gexpanded: boolean = true;

  criteria: BondPricingSearchCriteria;
  bonds: Bond[] = [];
  curves = BondPricerCurveTypeMap;

  bondPricing: BondPricing;
  bond: Bond;
  cashflows: BondCashFlows[] = [];
  bondCashFlowsDisplayColumns = [
    "PeriodStart",
    "PeriodEnd",
    "EffectiveRate",
    "PaymentDate",
    "InterestCashFlow",
    "RedemptionCashFlow",
    "TotalCashFlow",
    "ReimbursedNominal",
    "RemainingNominal",
    "FixStart",
    "FixEnd",
    "IndexationRate",
    "Mode",
    "AdditiveMargin",
    "MultiplicativeMargin",
    "Cap",
    "Floor",
    "ResetFrequency",
  ];

  paramsError = false;

  bondPricingDate;

  error;
  selectedISINS = SELECTEDISINS;

  constructor(
    private bondService: BondService,
    private pricingService: PricerService,
    private sss: SidebarStateService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.sss.setIsNavDisabled(false);
    this.criteria = new BondPricingSearchCriteria();
  }

  fillLists(): void {
    let validCriteria = new BondSearchCriteria();
    validCriteria.IsValid = true;
    this.bondService.Search(validCriteria, 1, 25).subscribe((res) => {
      this.bonds = res.body;
    });
  }

  getDetails(): void {
    let criteria = new BondSearchCriteria();
    criteria.Bond.Isin = this.criteria.isin;

    this.bondService.Search(criteria, 1, 1).subscribe(
      (res) => {
        this.bond = res.body[0];
        this.bondService.getBondCashFlows(this.bond.ID).subscribe(
          (res) => {
            this.cashflows = res;
            this.isLoadingResults = false;
          },
          (err) => {
            this.isLoadingResults = false;
          }
        );
      },
      (err) => {
        this.isLoadingResults = false;
      }
    );
  }

  getPrices(): void {
    this.isLoadingResults = true;
    this.error = null;
    this.paramsError = false;
    this.criteria.pricingDate = LONGDATE(this.bondPricingDate);
    this.series = [];
    if (
      this.criteria.curveType != null &&
      this.criteria.yieldToMaturity == null
    ) {
      this.pricingService.getBondPricingCurveType(this.criteria).subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.bondPricing = res;
          this.generateGraphData(
            this.bondPricing.Sensitivities || [],
            this.bondPricing.Time
          );
          this.generateCurveData(this.bondPricing.PricingCurve);
          this.getDetails();
          this.isLoadingResults = false;
        },
        (err) => {
          this.bondPricing = null;
          this.error = err.Message;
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
          this.bondPricing = res;
          // this.generateGraphData(
          //   this.bondPricing.Sensitivities,
          //   this.bondPricing.Time
          // );
          this.generateCurveData(this.bondPricing.PricingCurve);
          this.getDetails();
          this.isLoadingResults = false;
        },
        (err) => {
          this.bondPricing = null;
          this.error = err.Message;
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    } else {
      this.paramsError = true;
    }
  }

  generateGraphData(data, time) {
    let sensibilitiesData = [];
    if (data.length > 0) {
      data.forEach((item) => {
        sensibilitiesData.push({
          name: item.Tenor,
          value: item.Price,
        });
      });
      sensibilitiesData.push({ name: "Theta", value: time });
    }

    this.series = sensibilitiesData;
  }

  refreshData() {
    this.series = [...this.series];
    this.curveSeries = [...this.curveSeries];
  }

  generateCurveData(data) {
    this.curveData = [];
    Object.keys(data).map((key) => {
      this.curveData.push({
        name: key,
        value: data[key],
      });
    });
    this.curveData = this.curveData.sort((a, b) => {
      return new Date(a) > new Date(b) ? -1 : 1;
    });
    this.curveSeries = [{ name: "Pricing Curve", series: this.curveData }];
  }

  xAxis = true;
  yAxis = true;
  timeline = false;
  xAxisTicks = [];
  series: any[] = [];
  curveSeries: any[] = [];
  curveData: any[] = [];

  colorScheme = {
    domain: ["#5AA454", "#A10A28", "#C7B42C", "#AAAAAA"],
  };

  xtickformat = GraphHelpers.xTickDateFormat;

  navigateToEvolution(): void {
    this.router.navigate([
      {
        outlets: {
          sidebar: "analytics-sidebar",
          primary: "analytics/bond-price-evolution",
        },
      },
    ]);
  }
}
