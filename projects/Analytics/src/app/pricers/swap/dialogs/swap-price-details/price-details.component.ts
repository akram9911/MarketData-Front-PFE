import { Component, Inject, OnInit } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { MatTableDataSource } from "@angular/material/table";
import { extractMapDataToApexSeriesData } from "projects/Analytics/src/app/helpers/helpers";
import { ExcelService } from "src/app/core/services/excel.service";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";

@Component({
  selector: "app-price-details",
  templateUrl: "./price-details.component.html",
  styleUrls: ["./price-details.component.scss"],
})
export class PriceDetailsComponent implements OnInit {
  discountingCurveSensiChart;
  projectionCurveSensiChart;
  discountingCurveChart;
  projectionCurveChart;

  displayCols = [
    "CashFlow",
    "DiscountFactor",
    "FixStart",
    "FixEnd",
    "NPV",
    "PaymentDate",
    "Rate",
    "Notional",
    "PeriodStart",
    "PeriodEnd",
  ];
  dataSourceFirstLeg: MatTableDataSource<any>;
  displayColsFirstLeg = [];
  dataSourceSecondLeg: MatTableDataSource<any>;
  displayColsSecondLeg = [];

  constructor(
    public dialogRef: MatDialogRef<PriceDetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private excelService: ExcelService
  ) {}

  ngOnInit(): void {
    this.initCharts();
    this.initDataSource();

    // fill datasource with data passed from dialog
    this.dataSourceFirstLeg.data = this.data.price.FirstLegResult.mergedArrays;
    this.dataSourceSecondLeg.data = this.data.price.SecondLegResults.mergedArrays;
    this.displayColsFirstLeg = this.filterEmptyColumns(this.data.price.FirstLegResult.mergedArrays);
    this.displayColsSecondLeg = this.filterEmptyColumns(this.data.price.SecondLegResults.mergedArrays);
  }

  initDataSource(): void {
    this.dataSourceFirstLeg = new MatTableDataSource([]);
    this.dataSourceSecondLeg = new MatTableDataSource([]);
  }

  initCharts() {
    this.discountingCurveSensiChart = this.initChartOptions("Discounting Curve Sensibilities")
    this.projectionCurveSensiChart = this.initChartOptions("Projection Curve Sensibilities")
    this.discountingCurveChart = this.initChartOptions("Discounting Curve")
    this.projectionCurveChart = this.initChartOptions("Projection Curve")

    this.discountingCurveSensiChart.series = [
      {
        name: "First Leg Discounting Curve",
        data: extractMapDataToApexSeriesData(
          this.data.price.FirstLegResult?.DiscountingCurveSensis
        ),
        color: "#333F48",
      },
      {
        name: "Second Leg Discounting Curve",
        data: extractMapDataToApexSeriesData(
          this.data.price.SecondLegResults?.DiscountingCurveSensis
        ),
        color: "#658D1B",
      }
    ];
    this.projectionCurveSensiChart.series = [
      {
        name: "First Leg Projection Curve",
        data: extractMapDataToApexSeriesData(
          this.data.price.FirstLegResult?.ProjectionCurveSensis|| []
        ),
        color: "#333F48",
      },
      {
        name: "Second Leg Projection Curve",
        data: extractMapDataToApexSeriesData(
          this.data.price.SecondLegResults?.ProjectionCurveSensis|| []
        ),
        color: "#658D1B",
      }
    ];

    this.projectionCurveChart.series = [
      {
        name: "First Leg Projection Curve",
        data: extractMapDataToApexSeriesData(
          this.data.price.FirstLegResult?.ProjectionCurve || []
        ),
        color: "#333F48",
      },
      {
        name: "Second Leg Projection Curve",
        data: extractMapDataToApexSeriesData(
          this.data.price.SecondLegResults?.ProjectionCurve|| []
        ),
        color: "#658D1B",
      }
    ];
    this.discountingCurveChart.series = [
      {
        name: "First Leg Discounting Curve",
        data: extractMapDataToApexSeriesData(
          this.data.price.FirstLegResult?.DiscountingCurve
        ),
        color: "#333F48",
      },
      {
        name: "Second Leg Discounting Curve",
        data: extractMapDataToApexSeriesData(
          this.data.price.SecondLegResults?.DiscountingCurve
        ),
        color: "#658D1B",
      }
    ];
  }

  initChartOptions(title)  {
    return  {

      title: {
        text: title,
      },
      chart: {
        height: 240,
        type: "bar",
        toolbar : {
          show : true,

        }
      },
      series: [{
        name : 'First Leg',
        data : []
      }, {
        name : 'Second Leg',
        data : []
      }],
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
        tickAmount : 10
      },
      yaxis: {
        labels: {
          formatter(value) {
            return value.toFixed(2);
          },
        },
      },
    };
  }

  filterEmptyColumns(data): string[] {
    const cols = [];
    this.displayCols.map(key => {
      let flag = false;
      data.forEach(element => {
        flag = element[key] != null || flag;
      });
      if (flag) {
        cols.push(key);
      }
    });
    return cols;
  }

  refreshSeries(): void {
    this.discountingCurveSensiChart.series = [
      ...this.discountingCurveSensiChart.series,
    ];
  }

  exportData(dataSource: MatTableDataSource<any>, filename: string): void {
    if (dataSource.data.length > 0 ){
      this.excelService.exportAsExcelFile(dataSource.data, filename );
    }
  }
}
