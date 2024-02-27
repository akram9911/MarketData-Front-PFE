import { Component, Inject, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { extractMapDataToApexSeriesData } from "projects/Analytics/src/app/helpers/helpers";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { TenorEnum } from "../../../swap/models/swap-pricing.model";
import { FxForwardPricingCriteria } from "../../models/fxforward-pricing-criteria.model";
import { FxForwardPricerService } from "../../services/fx-forward-pricer.service";

@Component({
  selector: "app-fx-forward-price-details",
  templateUrl: "./fx-forward-price-details.component.html",
  styleUrls: ["./fx-forward-price-details.component.scss"],
})
export class FxForwardPriceDetailsComponent implements OnInit {
  isLoading = false;
  errors;

  ccy1DiscountingCurveSensi: Partial<ApexChartOptions>;
  ccy2DiscountingCurveSensi: Partial<ApexChartOptions>;

  ccy1DiscountingPricingSensi: Partial<ApexChartOptions>;
  ccy2DiscountingPricingSensi: Partial<ApexChartOptions>;

  result;

  constructor(
    public dialogRef: MatDialogRef<FxForwardPriceDetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private pricerService: FxForwardPricerService
  ) {}

  ngOnInit(): void {
    this.initCharts();
    this.getPriceDetails();
  }

  initCharts(): void {
    this.ccy1DiscountingCurveSensi = this.apexChartInit(
      "CCY 1 Discounting Curve Sensis"
    );
    this.ccy2DiscountingCurveSensi = this.apexChartInit(
      "CCY 2 Discounting Curve Sensis"
    );
    this.ccy1DiscountingPricingSensi = this.apexChartInit(
      "CCY 1 Discounting Pricing Sensis"
    );
    this.ccy2DiscountingPricingSensi = this.apexChartInit(
      "CCY 2 Discounting Pricing Sensis"
    );
  }

  getPriceDetails(): void {
    this.isLoading = true;
    this.errors = null;
    this.result = null;
    const criteria = new FxForwardPricingCriteria();
    criteria.KplusId = this.data.idKplus;
    criteria.PricingDate = this.data.price.PricingDate;
    criteria.calculateSensi = true;
    this.pricerService.getFxForwardPrice(criteria).subscribe(
      (res) => {
        this.result = res;
        this.generateChartsData(res);
        this.isLoading = false;
      },
      (err) => {
        this.result = null;
        this.isLoading = false;
        this.errors = err;
      }
    );
  }

  generateChartsData(res): void {
    this.ccy1DiscountingCurveSensi.series = [
      {
        name: "CCY1 Discounting Curve Sensi",
        data: extractMapDataToApexSeriesData(res.Ccy1DiscountingCurveSensis),
        color: "#333F48",
      },
    ];
    this.ccy2DiscountingCurveSensi.series = [
      {
        name: "CCY2 Discounting Curve Sensi",
        data: extractMapDataToApexSeriesData(res.Ccy2DiscountingCurveSensis),
        color: "#658D1B",
      },
    ];
    this.ccy1DiscountingPricingSensi.series = [
      {
        name: "CCY1 Discounting Pricing Curve",
        data: extractMapDataToApexSeriesData(res.Ccy1DiscountingPricingCurve),
        color: "#333F48",
      },
    ];
    this.ccy2DiscountingPricingSensi.series = [
      {
        name: "CCY2 Discounting Pricing Curve",
        data: extractMapDataToApexSeriesData(res.Ccy2DiscountingPricingCurve),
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
        animations: {
          enabled: false,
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
}
