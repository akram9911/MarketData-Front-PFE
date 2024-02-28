import { Component, Inject, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { extractMapDataToApexSeriesData, extractTenorDataToApexSeriesData } from "projects/Analytics/src/app/helpers/helpers";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { BondPricingSearchCriteria } from "../../models/bond-pricer-criteria.model";
import { BondPricingResult } from "../../models/bond-pricing-result.model";
import { BondPricerService } from "../../services/bond-pricer.service";

@Component({
  selector: "app-bond-price-details",
  templateUrl: "./bond-price-details.component.html",
  styleUrls: ["./bond-price-details.component.scss"],
})
export class BondPriceDetailsComponent implements OnInit {
  isLoading = false;
  errors;
  results;

  sensiChartOptions: Partial<ApexChartOptions>;
  pricingCurveChartOptions: Partial<ApexChartOptions>;
  constructor(
    public dialogRef: MatDialogRef<BondPriceDetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private pricerService: BondPricerService
  ) {}

  ngOnInit(): void {
    if (this.data.ytm) {
      this.getPriceYTM();
    } else {
      this.getPriceDetails();
    }
    this.initCharts();
  }

  initCharts(): void {
    this.sensiChartOptions = {
      title: {
        text: "Bond Price Sensibilities",
      },
      chart: {
        height: 240,
        type: "bar",
        toolbar: {
          show: true,
          export: {
            csv: {
              filename: "BondPriceSensis",
              columnDelimiter: ",",
              headerCategory: "Pricing Date",
              headerValue: "value",
              dateFormatter(timestamp) {
                return timestamp;
              },
            },
          },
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
      },
      yaxis: {
        labels: {
          formatter(value) {
            return value.toFixed(2);
          },
        },
      },
    };
    this.pricingCurveChartOptions = {
      title: {
        text: "Bond Pricing Curve ",
      },
      chart: {
        height: 350,
        type: "line",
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
      tooltip: {
        x: {
          format: "dd MMM yyyy",
        },
      },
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

  getPriceDetails(): void {
    this.isLoading = true;
    this.results = null;
    const criteria = new BondPricingSearchCriteria();
    criteria.isin = this.data.criteria.isin;
    criteria.pricingDate = this.data.element.PricingDate;
    criteria.curveType = this.data.curveType;
    this.pricerService.getBondPrice(criteria).subscribe(
      (res) => {
        this.results = res;
        this.fillChartsData(res);
        this.isLoading = false;
      },
      (err) => {
        this.errors = err;
        this.isLoading = false;
      }
    );
  }

  getPriceYTM(): void {
    this.isLoading = true;
    this.results = null;
    this.pricerService.getBondPriceYTM(this.data.criteria).subscribe(
      (res) => {
        this.results = res;
        this.fillChartsData(res);
        this.isLoading = false;
      },
      (err) => {
        this.isLoading = false;
        this.errors = err;
      }
    );
  }

  fillChartsData(obj: BondPricingResult): void {
    console.log(obj.Sensitivities)
    this.sensiChartOptions.series = [
      {
        data: extractTenorDataToApexSeriesData(obj.Sensitivities),
        name: "Bond Price Sensitivities",
        color: "#333F48",
      },
    ];
    this.pricingCurveChartOptions.series = [
      {
        data: extractMapDataToApexSeriesData(obj.PricingCurve),
        name: "Bond Pricing Curve",
        color: "#658D1B",
      },
    ];
  }

  /**
   * Helper function to retrieve data from Map Object
   * @param data
   * @returns
   */
  getChartData(data, isDate = false): any[] {
    const sensiSeries = [];
    Object.keys(data).map((key) => {
      sensiSeries.push({
        x: isDate ? new Date(key) : key,
        y: data[key],
      });
    });

    return sensiSeries;
  }
}
