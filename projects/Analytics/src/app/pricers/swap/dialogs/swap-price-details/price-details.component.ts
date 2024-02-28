import { Component, Inject, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { result } from "lodash";
import { extractMapDataToApexSeriesData } from "projects/Analytics/src/app/helpers/helpers";
import { ExcelService } from "src/app/core/services/excel.service";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { SwapPricingResults, TenorEnum } from "../../models/swap-pricing.model";
import { SwapPricerService } from "../../services/swap-pricer.service";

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

  errors;
  loading = false;

  constructor(
    public dialogRef: MatDialogRef<PriceDetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private excelService: ExcelService,
    private _swapPricerService: SwapPricerService
  ) {}

  ngOnInit(): void {
    this.dataSourceFirstLeg = new MatTableDataSource([]);
    this.dataSourceSecondLeg = new MatTableDataSource([]);
    this.getSwapPriceDetails();
  }

  getSwapPriceDetails(): void {
    this.loading = true;
    this._swapPricerService
      .getSwapPricingDetails({
        calculateSensi: this.data.calculateSensi,
        PricingDate: this.data.price.PricingDate,
        IdKplus: this.data.swap.KPLUSDealId,
      })
      .subscribe(
        (res) => {
          this.initCharts(res);
          this.mergeArrays(res);
          this.loading = false;
        },
        (err) => {
          this.errors = err;
        }
      );
  }

  firstLegMergedArrays = [];
  secondLegMergedArrays = [];

  mergeArrays(results: SwapPricingResults): void {
    this.firstLegMergedArrays = [];
    this.secondLegMergedArrays = [];
    [
      results.FirstLegResult.FixStarts,
      results.FirstLegResult.FixEnds,
      results.FirstLegResult.Rates,
      results.FirstLegResult.NPVs,
      results.FirstLegResult.CashFlows,
      results.FirstLegResult.DiscountFactors,
    ].some((arr) => {
      if (arr.length > 0) {
        arr.forEach((element, idx) => {
          this.firstLegMergedArrays.push({
            CashFlow: results.FirstLegResult.CashFlows[idx],
            DiscountFactor: results.FirstLegResult.DiscountFactors[idx],
            FixStart: results.FirstLegResult.FixStarts[idx],
            FixEnd: results.FirstLegResult.FixEnds[idx],
            NPV: results.FirstLegResult.NPVs[idx],
            PaymentDate: results.FirstLegResult.PaymentDates[idx],
            Rate: results.FirstLegResult.Rates[idx],
            Notional: results.FirstLegResult.Notionals[idx],
            PeriodStart: results.FirstLegResult.PeriodStarts[idx],
            PeriodEnd: results.FirstLegResult.PeriodEnds[idx],
          });
        });
        return true;
      }
    });
    // first Leg result arrays merge
    [
      results.SecondLegResults.FixStarts,
      results.SecondLegResults.FixEnds,
      results.SecondLegResults.Rates,
      results.SecondLegResults.NPVs,
      results.SecondLegResults.CashFlows,
      results.SecondLegResults.DiscountFactors,
    ].some((arr) => {
      if (arr.length > 0) {
        arr.forEach((element, idx) => {
          this.secondLegMergedArrays.push({
            CashFlow: results.SecondLegResults.CashFlows[idx],
            DiscountFactor: results.SecondLegResults.DiscountFactors[idx],
            FixStart: results.SecondLegResults.FixStarts[idx],
            FixEnd: results.SecondLegResults.FixEnds[idx],
            NPV: results.SecondLegResults.NPVs[idx],
            PaymentDate: results.SecondLegResults.PaymentDates[idx],
            Rate: results.SecondLegResults.Rates[idx],
            Notional: results.SecondLegResults.Notionals[idx],
            PeriodStart: results.SecondLegResults.PeriodStarts[idx],
            PeriodEnd: results.SecondLegResults.PeriodEnds[idx],
          });
        });
        return true;
      }
    });

    // fill datasource with data passed from dialog
    this.dataSourceFirstLeg.data = this.firstLegMergedArrays;
    this.dataSourceSecondLeg.data = this.secondLegMergedArrays;
    this.displayColsFirstLeg = this.filterEmptyColumns(
      this.firstLegMergedArrays
    );
    this.displayColsSecondLeg = this.filterEmptyColumns(
      this.secondLegMergedArrays
    );
  }

  initCharts(results: SwapPricingResults) {
    this.discountingCurveSensiChart = this.initChartOptions(
      "Discounting Curve Sensibilities"
    );
    this.projectionCurveSensiChart = this.initChartOptions(
      "Projection Curve Sensibilities"
    );
    this.discountingCurveChart = this.initChartOptions("Discounting Curve");
    this.projectionCurveChart = this.initChartOptions("Projection Curve");

    this.discountingCurveSensiChart.series = [
      {
        name: "First Leg Discounting Curve",
        data: extractMapDataToApexSeriesData(
          results.FirstLegResult?.DiscountingCurveSensis
        ),
        color: "#333F48",
      },
      {
        name: "Second Leg Discounting Curve",
        data: extractMapDataToApexSeriesData(
          results.SecondLegResults?.DiscountingCurveSensis
        ),
        color: "#658D1B",
      },
    ];
    this.projectionCurveSensiChart.series = [
      {
        name: "First Leg Projection Curve",
        data: extractMapDataToApexSeriesData(
          results.FirstLegResult?.ProjectionCurveSensis || []
        ),
        color: "#333F48",
      },
      {
        name: "Second Leg Projection Curve",
        data: extractMapDataToApexSeriesData(
          results.SecondLegResults?.ProjectionCurveSensis || []
        ),
        color: "#658D1B",
      },
    ];

    this.projectionCurveChart.series = [
      {
        name: "First Leg Projection Curve",
        data: extractMapDataToApexSeriesData(
          results.FirstLegResult?.ProjectionCurve || []
        ),
        color: "#333F48",
      },
      {
        name: "Second Leg Projection Curve",
        data: extractMapDataToApexSeriesData(
          results.SecondLegResults?.ProjectionCurve || []
        ),
        color: "#658D1B",
      },
    ];
    this.discountingCurveChart.series = [
      {
        name: "First Leg Discounting Curve",
        data: extractMapDataToApexSeriesData(
          results.FirstLegResult?.DiscountingCurve
        ),
        color: "#333F48",
      },
      {
        name: "Second Leg Discounting Curve",
        data: extractMapDataToApexSeriesData(
          results.SecondLegResults?.DiscountingCurve
        ),
        color: "#658D1B",
      },
    ];
  }

  initChartOptions(title) {
    return {
      title: {
        text: title,
      },
      chart: {
        height: 240,
        type: "bar",
        toolbar: {
          show: true,
        },
      },
      series: [
        {
          name: "First Leg",
          data: [],
        },
        {
          name: "Second Leg",
          data: [],
        },
      ],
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
    this.displayCols.map((key) => {
      let flag = false;
      data.forEach((element) => {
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
    if (dataSource.data.length > 0) {
      this.excelService.exportAsExcelFile(dataSource.data, filename);
    }
  }
}
