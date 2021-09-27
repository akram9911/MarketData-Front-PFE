import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import * as moment from "moment";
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
  criteria: SwapPricingSearchCriteria;
  isLoading = false;
  expanded: boolean = true;

  evolutionData = [];

  public chartOptions: Partial<ApexChartOptions>;

  constructor(
    private swapPricerService: SwapPricerService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.criteria = new SwapPricingSearchCriteria();
    this.criteria.IdKplus = 104;
    /* this.criteria.PricingDateStart = moment("2020-09-01").toString();
    this.criteria.PricingDateEnd = moment("2020-09-30").toString(); */
    this.initChart();
  }

  getSwapPricingResults(): void {
    this.isLoading = true;
    this.swapPricerService.getSwapPricing(this.criteria).subscribe(
      (res) => {
        this.results = res;
        this.generateGraphData(res);
        this.mergeArrays();
        this.isLoading = false;
      },
      (err) => {
        this.errors = err;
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
      ].some(arr => {
        if(arr.length > 0 ){
          arr.forEach((element, idx) => {
            x.FirstLegResult.mergedArrays.push({
              CashFlow : x.FirstLegResult.CashFlows[idx],
              DiscountFactor : x.FirstLegResult.DiscountFactors[idx],
              FixStart : x.FirstLegResult.FixStarts[idx],
              FixEnd : x.FirstLegResult.FixEnds[idx],
              NPV : x.FirstLegResult.NPVs[idx],
              PaymentDate : x.FirstLegResult.PaymentDates[idx],
              ForwardRate : x.FirstLegResult.ForwardRates[idx],
              Notional : x.FirstLegResult.Notionals[idx],
              PeriodStart : x.FirstLegResult.PeriodStarts[idx],
              PeriodEnd : x.FirstLegResult.PeriodEnds[idx],

            })
          })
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
      ].some(arr => {
        if(arr.length > 0 ){
          arr.forEach((element, idx) => {
            x.SecondLegResults.mergedArrays.push({
              CashFlow : x.SecondLegResults.CashFlows[idx],
              DiscountFactor : x.SecondLegResults.DiscountFactors[idx],
              FixStart : x.SecondLegResults.FixStarts[idx],
              FixEnd : x.SecondLegResults.FixEnds[idx],
              NPV : x.SecondLegResults.NPVs[idx],
              PaymentDate : x.SecondLegResults.PaymentDates[idx],
              ForwardRate : x.SecondLegResults.ForwardRates[idx],
              Notional : x.SecondLegResults.Notionals[idx],
              PeriodStart : x.SecondLegResults.PeriodStarts[idx],
              PeriodEnd : x.SecondLegResults.PeriodEnds[idx],

            })
          })
          return true;
        }
      })
    });
  }

  initChart(): void {
    this.chartOptions = {
      title: {
        text: "Swap Price Evolution",
      },
      chart: {
        height: 350,
        type: "line",
        events: {
          markerClick: (
            event,
            chartContext,
            { seriesIndex, dataPointIndex, config }
          ) => {
            this.showMarkerDialog(seriesIndex);
          },
        },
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
      data: this.evolutionData[idx].element,
      width: "80%",
      height : "90%"
    });
  }
}
