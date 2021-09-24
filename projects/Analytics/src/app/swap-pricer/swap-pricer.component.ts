import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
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
    this.initChart();
  }

  getSwapPricingResults(): void {
    this.isLoading = true;
    this.swapPricerService.getSwapPricing(this.criteria).subscribe(
      (res) => {
        this.results = res;
        this.generateGraphData(res);
        this.isLoading = false;
      },
      (err) => {
        this.errors = err;
        this.isLoading = false;
      },
      () => {}
    );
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
      width: "70%",
    });
  }
}
