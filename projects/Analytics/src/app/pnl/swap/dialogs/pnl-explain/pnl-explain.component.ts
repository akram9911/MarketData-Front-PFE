import { Component, Inject, OnInit } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { StringNullableChain } from "lodash";
import { TenorEnum } from "projects/Analytics/src/app/swap-pricer/models/swap-pricing.model";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { TimeSensitivities } from "../../../bond/models/bond-pnl.model";

@Component({
  selector: "app-pnl-explain",
  templateUrl: "./pnl-explain.component.html",
  styleUrls: ["./pnl-explain.component.scss"],
})
export class PnlExplainComponent implements OnInit {
  discountingMarketExplainChart: Partial<ApexChartOptions>;
  timeExplainChart: Partial<ApexChartOptions>;
  projectionMarketExplainChart: Partial<ApexChartOptions>;

  constructor(
    public dialogRef: MatDialogRef<PnlExplainComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.initCharts();
    this.fillChartsData();
  }

  initChart(seriesTitle: string, enumMap): ApexChartOptions {
    return {
      title: {
        text: seriesTitle,
      },
      chart: {
        height: 200,
        type: "bar",
        animations: {
          enabled: false,
        },
      },
      series: [],
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: "90%",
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
      xaxis: {
       tickAmount: 10,
       tickPlacement  :'on',
        categories : Object.keys(enumMap).filter(k => isNaN(Number(k)))
      },
      yaxis: {
        labels: {
          formatter: function (value) {
            return value.toFixed(2);
          },
        },
      },
    } as ApexChartOptions;
  }

  initCharts(): void {
    this.discountingMarketExplainChart = this.initChart(
      "Discounting Market Explain", TenorEnum
    );
    this.timeExplainChart = this.initChart("Time Explain", TimeSensitivities);
    this.projectionMarketExplainChart = this.initChart(
      "Projection Market Explain", TenorEnum
    );
  }

  fillChartsData(): void {
    this.discountingMarketExplainChart.series = [
      {
        name: "Leg One",
        data: this.fillChartData(
          this.data.pnl.PnlExplain.LegOneDiscountingMarketExplain
        ),
        color: "#333F48",
      },
      {
        name: "Leg Two",
        data: this.fillChartData(
          this.data.pnl.PnlExplain.LegTwoDiscountingMarketExplain
        ),
        color: "#658D1B",
      },
    ];
    this.timeExplainChart.series = [
      {
        name: "Leg One",
        data: this.fillChartData(this.data.pnl.PnlExplain.LegOneTimeExplain),
        color: "#333F48",
      },
      {
        name: "Leg Two",
        data: this.fillChartData(this.data.pnl.PnlExplain.LegTwoTimeExplain),
        color: "#658D1B",
      },
    ];
    this.projectionMarketExplainChart.series = [
      {
        name: "Leg One",
        data: this.fillChartData(
          this.data.pnl.PnlExplain.LegOneProjectionMarketExplain
        ),
        color: "#333F48",
      },
      {
        name: "Leg Two",
        data: this.fillChartData(
          this.data.pnl.PnlExplain.LegTwoProjectionMarketExplain
        ),
        color: "#658D1B",
      },
    ];
  }

  fillChartData(objData): any[] {
    let sensisData = [];
    Object.keys(objData).map((key) => {
      sensisData.push({
        x: key,
        y: objData[key],
      });
    });
    return sensisData;
  }
}
