import { Component, Inject, OnInit } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";

@Component({
  selector: "app-pnl-explain",
  templateUrl: "./pnl-explain.component.html",
  styleUrls: ["./pnl-explain.component.scss"],
})
export class PnlExplainComponent implements OnInit {
  LegOneDiscountingMarketExplainChart: Partial<ApexChartOptions>;
  LegOneTimeExplainChart: Partial<ApexChartOptions>;
  LegTwoDiscountingMarketExplainChart: Partial<ApexChartOptions>;
  LegTwoTimeExplainChart: Partial<ApexChartOptions>;
  LegOneProjectionMarketExplainChart: Partial<ApexChartOptions>;
  LegTwoProjectionMarketExplainChart: Partial<ApexChartOptions>;

  constructor(
    public dialogRef: MatDialogRef<PnlExplainComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.initCharts();
    this.fillChartsData();
  }

  initChart(seriesTitle: string): ApexChartOptions {
    return {
      title: {
        text: seriesTitle,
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
    } as ApexChartOptions;
  }

  initCharts(): void {
    this.LegOneDiscountingMarketExplainChart = this.initChart(
      "Leg One Discounting Market Explain"
    );
    this.LegOneTimeExplainChart = this.initChart("Leg One Time Explain");
    this.LegTwoDiscountingMarketExplainChart = this.initChart(
      "Leg Two Discounting Market Explain"
    );
    this.LegTwoTimeExplainChart = this.initChart("Leg Two Time Explain");
    this.LegOneProjectionMarketExplainChart = this.initChart(
      "Leg One Projection Market Explain"
    );
    this.LegTwoProjectionMarketExplainChart = this.initChart(
      "Leg Two Projection Market Explain"
    );
  }

  fillChartsData(): void {
    this.LegOneDiscountingMarketExplainChart.series = [
      {
        name: "LegOneDiscountingMarketExplain",
        data: this.fillChartData(
          this.data.pnl.PnlExplain.LegOneDiscountingMarketExplain
        ),
        color: "#333F48",
      },
    ];
    this.LegOneTimeExplainChart.series = [
      {
        name: "LegOneTimeExplain",
        data: this.fillChartData(this.data.pnl.PnlExplain.LegOneTimeExplain),
        color: "#333F48",
      },
    ];
    this.LegTwoDiscountingMarketExplainChart.series = [
      {
        name: "LegTwoDiscountingMarketExplain",
        data: this.fillChartData(
          this.data.pnl.PnlExplain.LegTwoDiscountingMarketExplain
        ),
        color: "#658D1B",
      },
    ];
    this.LegTwoTimeExplainChart.series = [
      {
        name: "LegTwoTimeExplain",
        data: this.fillChartData(this.data.pnl.PnlExplain.LegTwoTimeExplain),
        color: "#658D1B",
      },
    ];
    this.LegOneProjectionMarketExplainChart.series = [
      {
        name: "LegOneProjectionMarketExplain",
        data: this.fillChartData(
          this.data.pnl.PnlExplain.LegOneProjectionMarketExplain
        ),
        color: "#333F48",
      },
    ];
    this.LegTwoProjectionMarketExplainChart.series = [
      {
        name: "LegTwoProjectionMarketExplain",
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
