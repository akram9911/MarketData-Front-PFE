import { Component, Inject, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { extractMapDataToApexSeriesData } from "projects/Analytics/src/app/helpers/helpers";
import { ExcelService } from "src/app/core/services/excel.service";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { TenorEnum } from "../../../swap/models/swap-pricing.model";
import { CCSPricingCriteria } from "../../models/ccs-pricing-criteria.model";
import { CcsPricerService } from "../../services/ccs-pricer.service";

@Component({
  selector: "app-ccs-price-details",
  templateUrl: "./ccs-price-details.component.html",
  styleUrls: ["./ccs-price-details.component.scss"],
})
export class CcsPriceDetailsComponent implements OnInit {
  isLoading = false;
  errors;
  result;

  discountingCurveSensiChart: Partial<ApexChartOptions>;
  ProjectionCurveSensisChart: Partial<ApexChartOptions>;
  DiscountingPricingCurveChart: Partial<ApexChartOptions>;
  ProjectionPricingCurveChart: Partial<ApexChartOptions>;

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
    "Spot",
    "ValuationAdj",
    "ResetAdj",
    "YearFraction",
    "MultiplicativeMargin",
    "AdditiveMargin",
    "NPVCashFlow",
    "NotionalReset",
    "NPVNotionalReset",
  ];
  dataSourceFirstLeg: MatTableDataSource<any>;
  displayColsFirstLeg = [];
  dataSourceSecondLeg: MatTableDataSource<any>;
  displayColsSecondLeg = [];

  constructor(
    public dialogRef: MatDialogRef<CcsPriceDetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private excelService: ExcelService,
    private pricingService: CcsPricerService
  ) {}

  ngOnInit(): void {
    this.initCharts();
    this.initDataSource();
    // legs charts
    this.getCCSPrice();
    // Legs datatables
    this.dataSourceFirstLeg.data = this.data.price.FirstLegResult.mergedArrays;
    this.dataSourceSecondLeg.data =
      this.data.price.SecondLegResults.mergedArrays;
    this.displayColsFirstLeg = this.filterEmptyColumns(
      this.data.price.FirstLegResult.mergedArrays
    );
    this.displayColsSecondLeg = this.filterEmptyColumns(
      this.data.price.SecondLegResults.mergedArrays
    );
  }

  getCCSPrice(): void {
    const criteria = new CCSPricingCriteria();
    criteria.KplusId = this.data.idKplus;
    criteria.PricingDate = this.data.price.PricingDate;
    criteria.calculateSensi = true;
    this.isLoading = true;
    this.result = null;
    this.pricingService.getCCSPrice(criteria).subscribe(
      (res) => {
        this.result = res;
        this.fillChartSeries();
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  initCharts(): void {
    this.discountingCurveSensiChart = this.apexChartInit(
      "Discounting Curve Sensi"
    );
    this.ProjectionCurveSensisChart = this.apexChartInit(
      "Projection Curve Sensi"
    );
    this.DiscountingPricingCurveChart = this.apexChartInit(
      "Discounting Pricing Curve"
    );
    this.ProjectionPricingCurveChart = this.apexChartInit(
      "Projection Pricing Curve"
    );
  }
  initDataSource(): void {
    this.dataSourceFirstLeg = new MatTableDataSource([]);
    this.dataSourceSecondLeg = new MatTableDataSource([]);
  }

  filterEmptyColumns(data): string[] {
    const cols = [];
    this.displayCols.map((key) => {
      let flag = false;
      data.forEach((element) => {
        flag = element[key] != null || flag;
      });
      if (flag) { cols.push(key); }
    });
    return cols;
  }



  fillChartSeries(): void {
    this.discountingCurveSensiChart.series = [
      {
        name: "First Leg Discounting Curve",
        data: extractMapDataToApexSeriesData(
          this.result.FirstLegResult.DiscountingCurveSensis
        ),
        color: "#333F48",
      },
      {
        name: "Second Leg Discounting Curve",
        data: extractMapDataToApexSeriesData(
          this.result.SecondLegResults.DiscountingCurveSensis
        ),
        color: "#658D1B",
      },
    ];
    this.DiscountingPricingCurveChart.series = [
      {
        name: "First Leg Discounting Pricing Curve",
        data: extractMapDataToApexSeriesData(
          this.result.FirstLegResult.DiscountingPricingCurve
        ),
        color: "#333F48",
      },
      {
        name: "Second Leg Discounting Pricing Curve",
        data: extractMapDataToApexSeriesData(
          this.result.SecondLegResults.DiscountingPricingCurve
        ),
        color: "#658D1B",
      },
    ];

    this.ProjectionCurveSensisChart.series = [
      {
        name: "First Leg Projection Curve Sensi",
        data: extractMapDataToApexSeriesData(
          this.result.FirstLegResult.ProjectionCurveSensis
        ),
        color: "#333F48",
      },
      {
        name: "Second Leg Projection Curve Sensi",
        data: extractMapDataToApexSeriesData(
          this.result.SecondLegResults.ProjectionCurveSensis
        ),
        color: "#658D1B",
      },
    ];

    this.ProjectionPricingCurveChart.series = [
      {
        name: "First Leg Projection Pricing Curve",
        data: extractMapDataToApexSeriesData(
          this.result.FirstLegResult.ProjectionPricingCurve
        ),
        color: "#333F48",
      },
      {
        name: "Second Leg Projection Pricing Curve",
        data: extractMapDataToApexSeriesData(
          this.result.SecondLegResults.ProjectionPricingCurve
        ),
        color: "#658D1B",
      },
    ];
  }

  apexChartInit(title): any {
    return {
      title: {
        text: title,
      },
      chart: {
        height: 240,
        type: "bar",
        toolbar: {
          show: true,
          export: {
            csv: {
              filename: "DiscountingCurve",
              columnDelimiter: ",",
              headerCategory: "Pricing Date",
              headerValue: "value",
              dateFormatter(timestamp) {
                return timestamp;
              },
            },
          },
        },
        animations : {
          enabled : false
        }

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

  refreshSeries(): void {
    this.discountingCurveSensiChart.series = [
      ...this.discountingCurveSensiChart.series,
    ];
    this.DiscountingPricingCurveChart.series = [
      ...this.DiscountingPricingCurveChart.series,
    ];
    this.ProjectionPricingCurveChart.series = [
      ...this.ProjectionPricingCurveChart.series,
    ];
    this.ProjectionCurveSensisChart.series = [
      ...this.ProjectionCurveSensisChart.series,
    ];
  }
}
