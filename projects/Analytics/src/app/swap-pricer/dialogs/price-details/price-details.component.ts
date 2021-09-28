import { Component, Inject, OnInit } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { SwapPricingResults, TenorEnum } from "../../models/swap-pricing.model";

@Component({
  selector: "app-price-details",
  templateUrl: "./price-details.component.html",
  styleUrls: ["./price-details.component.scss"],
})
export class PriceDetailsComponent implements OnInit {
  firstLegResultDiscountingCurveSensiChart: Partial<ApexChartOptions>;
  secondLegResultDiscountingCurveSensiChart: Partial<ApexChartOptions>;

  constructor(
    public dialogRef: MatDialogRef<PriceDetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: SwapPricingResults
  ) {}

  ngOnInit(): void {
    this.initDiscountSensiCharts();
    this.firstLegResultDiscountingCurveSensiChart.series = [
      {
        name: "First Leg Discounting Curve",
        data: this.fillDiscountingChartData(
          this.data.FirstLegResult.DiscountingCurveSensis
        ),
        color : "#333F48"
      },
    ];
    this.secondLegResultDiscountingCurveSensiChart.series = [
      {
        name: "Second Leg Discounting Curve",
        data: this.fillDiscountingChartData(
          this.data.SecondLegResults.DiscountingCurveSensis
        ),
        color : "#658D1B"
      },
    ];
  }

  initDiscountSensiCharts(): void {
    this.firstLegResultDiscountingCurveSensiChart = {
        title: {
          text: "Discounting Curve Sensibilities",
        },
        chart: {
          height: 200,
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
      this.secondLegResultDiscountingCurveSensiChart = {
        title: {
          text: "Discounting Curve Sensibilities",
        },
        chart: {
          height: 200,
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
  }

  fillDiscountingChartData(data: [{ key: TenorEnum; value: number }]): any[] {
    let sensisData = [];
    Object.keys(data).map((key) => {
      sensisData.push({
        x: key,
        y: data[key],
      });
    });
    return sensisData;
  }

  refreshSeries(): void {
    this.firstLegResultDiscountingCurveSensiChart.series = [
      ...this.firstLegResultDiscountingCurveSensiChart.series,
    ];
    this.secondLegResultDiscountingCurveSensiChart.series = [
      ...this.secondLegResultDiscountingCurveSensiChart.series,
    ];
  }
}
