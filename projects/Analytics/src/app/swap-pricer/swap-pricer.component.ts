import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Title } from "@angular/platform-browser";
import * as moment from "moment";
import { format } from "path";
import { SwapDeal } from "projects/Deals/src/app/swaps/models/swap.model";
import { SwapDealService } from "projects/Deals/src/app/swaps/services/swap.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { PriceDetailsComponent } from "./dialogs/price-details/price-details.component";
import { SwapPricingSearchCriteria } from "./models/swap-pricing-search-criteria.model";
import { SwapPricingResults } from "./models/swap-pricing.model";
import { SwapPricerService } from "./services/swap-pricer.service";

@Component({
  selector: "app-swap-pricer",
  templateUrl: "./swap-pricer.component.html",
  styleUrls: ["./swap-pricer.component.scss"],
})
export class SwapPricerComponent implements OnInit {
  errors;
  results: SwapPricingResults[] = [];
  swapDetails: SwapDeal;
  displayedColumns: string[] = ["StartDate", "MaturityDate"];
  criteria: SwapPricingSearchCriteria;
  isLoading = false;
  expanded: boolean = true;

  evolutionData = [];

  public chartOptions: Partial<ApexChartOptions>;

  constructor(
    private swapPricerService: SwapPricerService,
    private swapService: SwapDealService,
    private dialog: MatDialog,
    private sss: SidebarStateService,
    private title: Title
  ) {
    this.sss.setIsNavDisabled(false);
    this.title.setTitle("CDG Capital - Swap Pricer");
  }

  ngOnInit(): void {
    this.criteria = new SwapPricingSearchCriteria();
    this.criteria.IdKplus = 104;
    this.criteria.PricingDateStart = moment("2020-09-01").toString();
    this.criteria.PricingDateEnd = moment("2020-09-30").toString();
    this.initChart();
    this.sss.NavToogle$.asObservable().subscribe((res) => {
      this.refreshSeries();
    });
  }

  getSwapDetails(kplusid: number): void {
    this.swapService.GetByKplusId(kplusid).subscribe(
      (res) => {
        this.swapDetails = res;
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  getSwapPricingResults(): void {
    this.isLoading = true;
    this.swapPricerService.getSwapPricing(this.criteria).subscribe(
      (res) => {
        this.results = res;
        this.getSwapDetails(this.criteria.IdKplus);
        this.generateGraphData(res);
        this.mergeArrays();
        this.isLoading = false;
      },
      (err) => {
        this.errors = err;
        this.results = null;
        this.isLoading = false;
      },
      () => {}
    );
  }

  mergeArrays() {
    this.results.map((x, idx) => {
      x.FirstLegResult.mergedArrays = [];
      x.SecondLegResults.mergedArrays = [];
      //first Leg result arrays merge
      [
        x.FirstLegResult.FixStarts,
        x.FirstLegResult.FixEnds,
        x.FirstLegResult.ForwardRates,
        x.FirstLegResult.NPVs,
        x.FirstLegResult.CashFlows,
        x.FirstLegResult.DiscountFactors,
      ].some((arr) => {
        if (arr.length > 0) {
          arr.forEach((element, idx) => {
            x.FirstLegResult.mergedArrays.push({
              CashFlow: x.FirstLegResult.CashFlows[idx],
              DiscountFactor: x.FirstLegResult.DiscountFactors[idx],
              FixStart: x.FirstLegResult.FixStarts[idx],
              FixEnd: x.FirstLegResult.FixEnds[idx],
              NPV: x.FirstLegResult.NPVs[idx],
              PaymentDate: x.FirstLegResult.PaymentDates[idx],
              ForwardRate: x.FirstLegResult.ForwardRates[idx],
              Notional: x.FirstLegResult.Notionals[idx],
              PeriodStart: x.FirstLegResult.PeriodStarts[idx],
              PeriodEnd: x.FirstLegResult.PeriodEnds[idx],
            });
          });
          return true;
        }
      });

      //second Leg result arrays merge
      [
        x.SecondLegResults.FixStarts,
        x.SecondLegResults.FixEnds,
        x.SecondLegResults.ForwardRates,
        x.SecondLegResults.NPVs,
        x.SecondLegResults.CashFlows,
        x.SecondLegResults.DiscountFactors,
      ].some((arr) => {
        if (arr.length > 0) {
          arr.forEach((element, idx) => {
            x.SecondLegResults.mergedArrays.push({
              CashFlow: x.SecondLegResults.CashFlows[idx],
              DiscountFactor: x.SecondLegResults.DiscountFactors[idx],
              FixStart: x.SecondLegResults.FixStarts[idx],
              FixEnd: x.SecondLegResults.FixEnds[idx],
              NPV: x.SecondLegResults.NPVs[idx],
              PaymentDate: x.SecondLegResults.PaymentDates[idx],
              ForwardRate: x.SecondLegResults.ForwardRates[idx],
              Notional: x.SecondLegResults.Notionals[idx],
              PeriodStart: x.SecondLegResults.PeriodStarts[idx],
              PeriodEnd: x.SecondLegResults.PeriodEnds[idx],
            });
          });
          return true;
        }
      });
    });
  }

  initChart(): void {
    this.chartOptions = {
      title: {
        text: "Swap Price Evolution",
      },
      chart: {
        height: 350,
        type: "area",
        events: {
          markerClick: (
            event,
            chartContext,
            { seriesIndex, dataPointIndex, config }
          ) => {
            this.showMarkerDialog(seriesIndex);
          },
        },
        toolbar : {
          show : true ,
          export : {
            csv : {
              filename : 'DiscountingCurve',
              columnDelimiter : ',',
              headerCategory : 'Pricing Date',
              dateFormatter(timestamp) : string {
                return new Date(timestamp).toDateString()
              }
            }
          }
        }
      },
      colors: ["#333F48"],
      series: [],
      xaxis: {
        type: "datetime",
        labels: {
          format: "MMM dd yyyy",
        },
        tooltip: {
          enabled: false,
        },
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
      },
      fill: {
        gradient : {
          opacityFrom : 0.7,
          opacityTo : 0,
        }
      },
      yaxis: {
        labels: {
          show: true,
          formatter: function (value: number) {
            return value.toFixed(4);
          },
        },
        tickAmount: 4,
        floating: false,
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
      },
      stroke: {
        width: 3,
        curve :'straight'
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
      dataLabels : {
        enabled : false
      }
    };
  }

  refreshSeries(): void {
    this.chartOptions.series = [...this.chartOptions.series];
  }

  generateGraphData(data: SwapPricingResults[]) {
    this.evolutionData = data.map((x) => {
      return {
        x: new Date(x.PricingDate),
        y: x.Price,
        element: x,
      };
    });
    this.chartOptions.series = [
      { name: "Pricing Curve", data: this.evolutionData },
    ];
  }

  showMarkerDialog(idx: number): void {
    const dialogRef = this.dialog.open(PriceDetailsComponent, {
      data: { price: this.evolutionData[idx].element, swap: this.swapDetails },
      width: "80%",
      height: "90%",
    });
  }
}
