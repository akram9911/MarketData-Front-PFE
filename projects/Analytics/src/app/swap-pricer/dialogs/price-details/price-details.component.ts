import { Component, Inject, OnInit } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { MatTableDataSource } from "@angular/material/table";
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

  displayCols = [
    "CashFlow",
    "DiscountFactor",
    "FixStart",
    "FixEnd",
    "NPV",
    "PaymentDate",
    "ForwardRate",
    "Notional",
    "PeriodStart",
    "PeriodEnd",
  ];
  dataSourceFirstLeg : MatTableDataSource<any>;
  displayColsFirstLeg = []
  dataSourceSecondLeg : MatTableDataSource<any>;
  displayColsSecondLeg = []

  constructor(
    public dialogRef: MatDialogRef<PriceDetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.initDiscountSensiCharts();
    this.initDataSource();
    this.firstLegResultDiscountingCurveSensiChart.series = [
      {
        name: "First Leg Discounting Curve",
        data: this.fillDiscountingChartData(
          this.data.price.FirstLegResult.DiscountingCurveSensis
        ),
        color: "#333F48",
      },
    ];
    this.secondLegResultDiscountingCurveSensiChart.series = [
      {
        name: "Second Leg Discounting Curve",
        data: this.fillDiscountingChartData(
          this.data.price.SecondLegResults.DiscountingCurveSensis
        ),
        color: "#658D1B",
      },
    ];
    //fill datasource with data passed from dialog
    this.dataSourceFirstLeg.data = this.data.price.FirstLegResult.mergedArrays
    this.dataSourceSecondLeg.data = this.data.price.SecondLegResults.mergedArrays
    this.displayColsFirstLeg = this.filterEmptyColumns(this.data.price.FirstLegResult.mergedArrays)
    this.displayColsSecondLeg = this.filterEmptyColumns(this.data.price.SecondLegResults.mergedArrays)
  }

  initDataSource() : void {
    this.dataSourceFirstLeg = new MatTableDataSource([]);
    this.dataSourceSecondLeg = new MatTableDataSource([]);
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

  filterEmptyColumns(data) : string[] {
    let cols = []
    this.displayCols.map(key => {
      let flag = false
      data.forEach(element => {
        flag = element[key] != null || flag
      });
      if(flag)
        cols.push(key)
    })
    return cols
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
