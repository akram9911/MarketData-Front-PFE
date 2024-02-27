import { Component, OnInit } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { Title } from "@angular/platform-browser";
import * as moment from "moment";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { FxForwardPriceDetailsComponent } from "./dialogs/fx-forward-price-details/fx-forward-price-details.component";
import { FxForwardPricingCriteria } from "./models/fxforward-pricing-criteria.model";
import { FxForwardPricerService } from "./services/fx-forward-pricer.service";

@Component({
  selector: "app-fx-forward-pricer",
  templateUrl: "./fx-forward.component.html",
  styleUrls: ["./fx-forward.component.scss"],
})
export class FxForwardPricerComponent extends TerminateComponent implements OnInit {
  isLoading = false;
  results = [];
  errors;
  expanded = true;

  evolutionData = [];

  criteria: FxForwardPricingCriteria;
  chartOptions: Partial<ApexChartOptions>;

  constructor(
    private sss: SidebarStateService,
    private title: Title,
    private pricingService: FxForwardPricerService,
    private dialog: MatDialog
  ) {
    super();
    this.sss.setIsNavDisabled(false);
    this.title.setTitle("CDG Capital - FxFoward Pricer");
  }

  ngOnInit(): void {
    this.criteria = new FxForwardPricingCriteria();
    this.criteria.KplusId = 967189;
    this.criteria.PricingDateStart = moment("2019-02-08").toDate();
    this.criteria.PricingDateEnd = moment("2019-04-17").toDate();
    this.initChart();
    this.sss.NavToogle$.asObservable().subscribe((res) => {
      this.refreshSeries();
    });
  }

  refreshSeries() {
    this.chartOptions.series = [...this.chartOptions.series];
  }

  initChart(): void {
    this.chartOptions = {
      title: {
        text: "FxForward Price Evolution",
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
        toolbar: {
          show: true,
          export: {
            csv: {
              filename: "DiscountingCurve",
              columnDelimiter: ",",
              headerCategory: "Pricing Date",
              dateFormatter(timestamp): string {
                return new Date(timestamp).toDateString();
              },
            },
          },
        },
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
        gradient: {
          opacityFrom: 0.7,
          opacityTo: 0,
        },
      },
      yaxis: {
        labels: {
          show: true,
          formatter(value: number) {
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
        curve: "straight",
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
      dataLabels: {
        enabled: false,
      },
    };
  }

  getFxForwardPricingResults(): void {
    this.isLoading = true;
    this.pricingService.getFxForwardPriceEvolution(this.criteria).subscribe(
      (res) => {
        this.results = res;
        this.generateGraphData(res);
        this.isLoading = false;
      },
      (err) => {
        this.errors = err;
        this.results = [];
        this.isLoading = false;
      },
      () => {}
    );
  }

  generateGraphData(data: any) {
    this.evolutionData = data.map((x) => {
      return {
        x: new Date(x.PricingDate),
        y: x.Price,
        element: x,
      };
    });
    this.chartOptions.series = [
      {
        name: "FxForward Pricing Curve",
        data: this.evolutionData,
        color: "#333F48",
      },
    ];
  }

  showMarkerDialog(idx: any) {
    const dialogRef = this.dialog.open(FxForwardPriceDetailsComponent, {
      data: { price: this.evolutionData[idx].element , idKplus : this.criteria.KplusId},
      width: "80%",
      height: "90%",
    });
  }
}
