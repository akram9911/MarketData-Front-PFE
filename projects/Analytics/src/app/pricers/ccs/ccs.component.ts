import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Title } from "@angular/platform-browser";
import * as moment from "moment";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { CcsPriceDetailsComponent } from "./dialogs/ccs-price-details/ccs-price-details.component";
import { CCSPricingCriteria } from "./models/ccs-pricing-criteria.model";
import { CcsPricerService } from "./services/ccs-pricer.service";

@Component({
  selector: "app-ccs",
  templateUrl: "./ccs.component.html",
  styleUrls: ["./ccs.component.scss"],
})
export class CCSPricerComponent extends TerminateComponent implements OnInit {
  isLoading = false;
  errors;
  results = [];
  evolutionData = [];
  expanded = true;

  criteria: CCSPricingCriteria;
  chartOptions: Partial<ApexChartOptions>;

  constructor(
    private ccsPricer: CcsPricerService,
    private sss: SidebarStateService,
    private title: Title,
    private dialog: MatDialog
  ) {
    super();
    this.sss.setIsNavDisabled(false);
    this.title.setTitle("CDG Capital - CCS Pricer");
  }

  ngOnInit(): void {
    this.criteria = new CCSPricingCriteria();
    this.criteria.KplusId = 87;
    this.criteria.PricingDateStart = moment("2019-06-10").toDate();
    this.criteria.PricingDateEnd = moment("2019-06-12").toDate();
    this.initChart();
    this.sss.NavToogle$.asObservable().subscribe((res) => {
      this.refreshSeries();
    });
  }

  initChart(): void {
    this.chartOptions = {
      title: {
        text: "CCS Price Evolution",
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

  getCCSPricingResults(): void {
    this.isLoading = true;
    this.ccsPricer.getCCSPriceEvolution(this.criteria).subscribe(
      (res) => {
        this.results = res;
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

  generateGraphData(data: any) {
    this.evolutionData = data.map((x) => {
      return {
        x: new Date(x.PricingDate),
        y: x.Price,
        element: x,
      };
    });
    this.chartOptions.series = [
      { name: "CCS Pricing Curve", data: this.evolutionData, color : "#333F48" },
    ];
  }

  mergeArrays(): void {
    this.results.map((x, idx) => {
      x.FirstLegResult.mergedArrays = [];
      x.SecondLegResults.mergedArrays = [];
      //first Leg result arrays merge
      [
        x.FirstLegResult.FixStarts,
        x.FirstLegResult.FixEnds,
        x.FirstLegResult.Rates,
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
              Rate: x.FirstLegResult.Rates[idx],
              Notional: x.FirstLegResult.Notionals[idx],
              PeriodStart: x.FirstLegResult.PeriodStarts[idx],
              PeriodEnd: x.FirstLegResult.PeriodEnds[idx],
             // Forward: x.FirstLegResult.Forwards[idx],
              Spot: x.FirstLegResult.Spots[idx],
              ValuationAdj: x.FirstLegResult.ValuationAdjs[idx],
              ResetAdj: x.FirstLegResult.ResetAdjs[idx],
             // NotionalAdj: x.FirstLegResult.NotionalAdjs[idx],
              YearFraction: x.FirstLegResult.YearFractions[idx],
              MultiplicativeMargin: x.FirstLegResult.MultiplicativeMargins[idx],
              AdditiveMargin: x.FirstLegResult.AdditiveMargins[idx],
              NPVCashFlow: x.FirstLegResult.NPVCashFlows[idx],
              NotionalReset: x.FirstLegResult.NotionalResets[idx],
              NPVNotionalReset: x.FirstLegResult.NPVNotionalResets[idx],
            });
          });
          return true;
        }
      });

      //second Leg result arrays merge
      [
        x.SecondLegResults.FixStarts,
        x.SecondLegResults.FixEnds,
        x.SecondLegResults.Rates,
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
              Rate: x.SecondLegResults.Rates[idx],
              Notional: x.SecondLegResults.Notionals[idx],
              PeriodStart: x.SecondLegResults.PeriodStarts[idx],
              PeriodEnd: x.SecondLegResults.PeriodEnds[idx],
              //Forward: x.SecondLegResults.Forwards[idx],
              Spot: x.SecondLegResults.Spots[idx],
              ValuationAdj: x.SecondLegResults.ValuationAdjs[idx],
              ResetAdj: x.SecondLegResults.ResetAdjs[idx],
            //  NotionalAdj: x.SecondLegResults.NotionalAdjs[idx],
              YearFraction: x.SecondLegResults.YearFractions[idx],
              MultiplicativeMargin:
                x.SecondLegResults.MultiplicativeMargins[idx],
              AdditiveMargin: x.SecondLegResults.AdditiveMargins[idx],
              NPVCashFlow: x.SecondLegResults.NPVCashFlows[idx],
              NotionalReset: x.SecondLegResults.NotionalResets[idx],
              NPVNotionalReset: x.SecondLegResults.NPVNotionalResets[idx],
            });
          });
          return true;
        }
      });
    });
  }

  refreshSeries(): void {
    this.chartOptions.series = [...this.chartOptions.series];
  }

  showMarkerDialog(idx): void {
    const dialogRef = this.dialog.open(CcsPriceDetailsComponent, {
      data: { price: this.evolutionData[idx].element , idKplus : this.criteria.KplusId},
      width: "80%",
      height: "90%",
    });
  }
}
