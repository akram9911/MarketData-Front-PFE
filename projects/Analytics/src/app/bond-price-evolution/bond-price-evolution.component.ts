import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { BondCashFlows } from "projects/ReferentialData/src/app/bonds/models/bond-cashflow.model";
import { Bond } from "projects/ReferentialData/src/app/bonds/models/bond.model";
import { BondService } from "projects/ReferentialData/src/app/bonds/services/bond.service";
import { BondSearchCriteria } from "projects/ReferentialData/src/app/entities/models/bond-search-criteria.model";
import { LONGDATE } from "src/app/core/common/helpers/helpers";
import { GraphHelpers } from "src/app/core/graphs/graph-helpers";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import {
  BondPricingSearchCriteria,
  BondPricerCurveTypeMap,
} from "../pricers/bond/models/bond-pricer-criteria.model";
import { BondPricing } from "../bond-pricer/models/bond-pricing.model";
import { PricerService } from "../bond-pricer/services/pricer.service";
export const SELECTEDISINS = [
  { isin: "MA0002010413", name: "BDT DU 19042011 4 15 A 10 ANS" },
  { isin: "MA0002009936", name: "BDT DU 01032010 4 20 A 15 ANS " },
  { isin: "MA0002009993", name: "BDT DU 03052010 4 40 A 20 ANS" },
  { isin: "MA0002008128", name: "BDT DU 05/02/2007 3,65% A 15 ANS" },
  { isin: "MA0002007740", name: "BDT DU 02/01/2006 5,95% A 20 ANS" },
  { isin: "MA0002008029", name: "BDT DU 04/12/2006 4,50% A 30 ANS" },
  { isin: "MA0002007922", name: "BDT DU 05/06/2006 5,15% A 20 ANS" },
  { isin: "MA0002007641", name: "BDT DU 03/10/2005 5,95% A 20 ANS" },
  { isin: "MA0002007518", name: "BDT DU 28/02/2005 6,00% A 20 ANS" },
  { isin: "MA0002007096", name: "BDT DU 05/04/2004 6,10% A 20 ANS" },
  { isin: "MA0002010934", name: "BDT DU 19/04/2012 4,40% 15 ANS" },
  { isin: "MA0002015198", name: "BDT 050218 10 ANS 3,30" },
  { isin: "MA0002015248", name: "BDT 020418 20 ANS 3,95" },
  { isin: "MA0002015545", name: "BDT 160735 3 15A" },
  { isin: "MA0002015537", name: "BDT 140250 4 30A" },
  { isin: "MA0002015529", name: "BDT 170630 2.7 10A" },
  { isin: "MA0002015362", name: "BDT 150419 3.50% 15A" },
  { isin: "MA0002015388", name: "BDT 141019 2.60 5 ANS" },
  { isin: "MA0002014944", name: "BDT DU 17/04/2017 2,80% A 5 ANS" },
  { isin: "MA0002015073", name: "BDT 18/09/2017 2,85% 5 YEARS" },
];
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
  selectedISINS = SELECTEDISINS;
  error;

  public chartOptions: Partial<ApexChartOptions>;

  constructor(
    private bondService: BondService,
    private pricingService: PricerService,
    private sss: SidebarStateService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.sss.setIsNavDisabled(false);
    this.fillLists();
    this.criteria = new BondPricingSearchCriteria();
    this.initChart();
    this.sss.NavToogle$.asObservable().subscribe((res) => {
      this.refreshSeries();
    });
  }

  initChart(): void {
    this.chartOptions = {
      title: {
        text: "Pricing Curve",
      },
      chart: {
        height: 350,
        type: "line",
      },
      colors: ["#545454"],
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
  }

  fillLists(): void {
    let validCriteria = new BondSearchCriteria();
    validCriteria.IsValid = true;
    this.bondService.Search(validCriteria, 1, 25).subscribe((res) => {
      this.bonds = res.body;
    });
  }

  getPrices(): void {
    this.paramsError = false;
    this.criteria.pricingDateStart = LONGDATE(this.bondPricingDateStart);
    this.criteria.pricingDateEnd = LONGDATE(this.bondPricingDateEnd);
    this.isLoadingResults = true;
    this.pricingService.getBondPriceEvolution(this.criteria).subscribe(
      (res) => {
        this.isEmptyResults = false;
        this.bondPriceEvolution = res;
        this.generateGraphData(res);
        this.getDetails();
        this.isLoadingResults = false;
      },
      (err) => {
        this.error = err.Message;
        this.bondPriceEvolution = null;
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
  }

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
            this.error = err.Message;
            this.isLoadingResults = false;
          }
        );
      },
      (err) => {
        this.error = err.Message;
        this.isLoadingResults = false;
      }
    );
  }

  generateGraphData(data) {
    let evolutionData = [];
    Object.keys(data).map((key) => {
      evolutionData.push({
        x: new Date(key),
        y: data[key],
      });
    });
    this.chartOptions.series = [{ name: "Pricing Curve", data: evolutionData }];
  }

  navigateToPrice(): void {
    this.router.navigate([
      {
        outlets: {
          sidebar: "analytics-sidebar",
          primary: "analytics/bond-pricer",
        },
      },
    ]);
  }
}
