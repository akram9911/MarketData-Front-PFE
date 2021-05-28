import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { BondCashFlows } from "projects/ReferentialData/src/app/bonds/models/bond-cashflow.model";
import { Bond } from "projects/ReferentialData/src/app/bonds/models/bond.model";
import { BondService } from "projects/ReferentialData/src/app/bonds/services/bond.service";
import { BondSearchCriteria } from "projects/ReferentialData/src/app/entities/models/bond-search-criteria.model";
import { LONGDATE, SHORTDATE } from "src/app/core/common/helpers/helpers";
import { GraphHelpers } from "src/app/core/graphs/graph-helpers";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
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

  public chartOptions: Partial<ApexChartOptions>;
  public lineChartOptions: Partial<ApexChartOptions>;

  constructor(
    private bondService: BondService,
    private pricingService: PricerService,
    private sss: SidebarStateService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.sss.setIsNavDisabled(false);
    this.criteria = new BondPricingSearchCriteria();
    this.initChartOptions();
    this.sss.NavToogle$.asObservable().subscribe((res) => {
      this.refreshSeries();
    });
  }

  initChartOptions(): void {
    this.chartOptions = {
      title: {
        text: "Bond Pricer",
      },
      chart: {
        height: 350,
        type: "bar",
      },
      series: [],
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: "55%",
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        show: true,
        width: 2,
        colors: ["transparent"],
      },
      noData: {
        text: "No Data",
        align: "center",
        verticalAlign: "middle",
        offsetX: 0,
        offsetY: 0,
        style: {
          color: "#202E33",
          fontSize: "20px",
          fontFamily: "Roboto",
        },
      },
      xaxis: {},
      yaxis: {
        labels: {
          formatter: function (value) {
            return value.toFixed(2);
          },
        },
      },
    };
    this.lineChartOptions = {
      title: {
        text: "Pricing Curve",
      },
      chart: {
        height: 350,
        type: "line",
      },
      colors : ["#545454"],
      series: [],
      xaxis: {
        type: "datetime",
        labels: {
          format: "MMM dd yyyy",
        },
        tooltip: {
          enabled: false,
        },
      },
      yaxis: {
        labels: {
          show: true,
          formatter: function (value: number) {
            return value.toFixed(4);
          },
        },
      },
      stroke: {
        width: 3,
      },
      noData: {
        text: "No Data",
        align: "center",
        verticalAlign: "middle",
        offsetX: 0,
        offsetY: 0,
        style: {
          color: "#202E33",
          fontSize: "20px",
          fontFamily: "Roboto",
        },
      },
    };
  }

  /**
   * Refresh the series when the sidebar toggles so the chart views triggers the redraw
   */
  refreshSeries(): void {
    this.chartOptions.series = [...this.chartOptions.series];
      this.lineChartOptions.series = [...this.lineChartOptions.series];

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
    this.chartOptions.series = [];
    this.lineChartOptions.series = [];
    if (
      this.criteria.curveType != null &&
      this.criteria.yieldToMaturity == null
    ) {
      this.pricingService.getBondPricingCurveType(this.criteria).subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.bondPricing = res;

          this.generateCurveData(this.bondPricing);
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

          this.generateCurveData(
            this.bondPricing.Sensitivities
          );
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

  generateCurveData(data) {
    this.curveData = [];
    //Sensis Column Chart
    let sensibilitiesData = [];
    let sensibilitiesLabels = [];
    if(data.Sensitivities != null ){
      data.Sensitivities.map((x) => {
        sensibilitiesData.push(x.Price);
        sensibilitiesLabels.push(x.Tenor);
      });
      sensibilitiesData.push(data.Time);
      sensibilitiesLabels.push("Theta");
      this.chartOptions.series = [
        {
          name: "Bond Pricing",
          data: sensibilitiesData,
        },
      ];
      this.chartOptions.xaxis.categories = sensibilitiesLabels;
    }

    //pricing curve line chart
    Object.keys(data.PricingCurve).map((key) => {
      this.curveData.push({
        x: new Date(key),
        y: data.PricingCurve[key],
      });
    });
    this.lineChartOptions.series = [
      { name: "Pricing Curve", data: this.curveData },
    ];
  }

  curveData: any[] = [];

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
