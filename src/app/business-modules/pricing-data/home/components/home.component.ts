import { Component, OnInit, ViewChild } from "@angular/core";
import { FundingCurveMADService } from "../../components/funding-curve/services/fundingcurve-mad.service";
import { FundingCurveEURService } from "../../components/funding-curve/services/fundingcurve-eur.service";
import { FundingCurveUSDService } from "../../components/funding-curve/services/fundingcurve-usd.service";
import { FundingCurveGBPService } from "../../components/funding-curve/services/fundingcurve-gbp.service";
import { FundingCurveJPYService } from "../../components/funding-curve/services/fundingcurve-jpy.service";
import { FxforwardService } from "../../components/fx-forward/services/fxforward.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { FxForwardSearchCriteria } from "../../components/fx-forward/models/search/fxforward-search-criteria.model";
import { FundingCurveSearchCriteria } from "../../components/funding-curve/models/search/fundingcurve-search-criteria.model";
import { PricingDataJobHistoryService } from "../../job-monitor/services/job-history.service";
import { PricingDataJobHistory } from "../../job-monitor/models/job-history.model";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { Currency, CurrencyMap } from "../../components/common/enums/currency.enum";
import { ChartComponent } from "ng-apexcharts";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { BAMCurveService } from "../../components/bam-curve/services/bamcurve.service";
import { CurveService } from "../../components/funding-curve/services/curve.service";

@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"],
})
export class HomeComponent implements OnInit {
  constructor(
    private _titleService: Title,
    private curveService: CurveService,
    private _bamService: BAMCurveService,
    private _sss: SidebarStateService
  ) {
    this._sss.NavToogle$.asObservable().subscribe((res) => {
      this.FundingCurveChartOptions.series = [
        ...this.FundingCurveChartOptions.series,
      ];
      this.BamCurveChartOptions.series = [...this.BamCurveChartOptions.series];
    });
  }
  currencies = Currency;
  fundingCurveTradeDate: Date;
  currency = Currency.MAD;

  fxForwardTradedate: Date;
  currenciesMap = CurrencyMap;
  COMBOS = [
    {
      CC1: Currency.EUR,
      CC2: Currency.USD,
    },
    {
      CC1: Currency.USD,
      CC2: Currency.GBP,
    },
    {
      CC1: Currency.USD,
      CC2: Currency.JPY,
    },
  ];
  currencyCombo;
  fxfRateData = [];

  loadingFunding = false;
  loadingFx = false;

  emptyFunding = false;
  emptyFx = false;

  rateData: any[] = [];
  discountFactorData: any[] = [];
  SeriesDisabled = true;

  public FundingCurveChartOptions: Partial<ApexChartOptions>;
  public BamCurveChartOptions: Partial<ApexChartOptions>;

  @ViewChild("FundingCurveChart") FundingCurveChart: ChartComponent;

  ngOnInit() {
    this._sss.setIsNavDisabled(false);
    this._titleService.setTitle("CDG Capital - Pricing Data");
    this.currencyCombo = this.COMBOS[0];
    this.initChartOptions();
    this.populateFundingCurveData();
    this.populateBAMCurveData();
  }

  initChartOptions(): void {
    this.FundingCurveChartOptions = {
      chart: {
        height: 400,
        type: "area",
        toolbar: {
          show: false,
        },
        redrawOnWindowResize: true,
        redrawOnParentResize: true,
      },
      series: [],
      xaxis: {
        type: "datetime",
        labels: {
          format: "MMM yyyy",
        },
        tooltip: {
          enabled: true,
        },
        tickAmount: 5,
      },
      yaxis: {
        tickAmount: 8,
        tooltip: {
          enabled: true,
        },
        labels: {
          formatter(value: number) {
            return value.toFixed(2);
          },
        },
      },
      tooltip: {
        x: {
          format: "dd MMM yyyy",
        },
        followCursor: true,
        enabled: true,
      },
      stroke: {
        curve: "smooth",
        width: 1,
      },
      dataLabels: {
        enabled: true,
        formatter(value: number) {
          return value.toFixed(2);
        },
      },
    };

    this.BamCurveChartOptions = {
      chart: {
        height: 400,
        type: "area",
        toolbar: {
          show: false,
        },
      },
      series: [],
      xaxis: {
        type: "datetime",
        labels: {
          format: "MMM yyyy",
        },
        tooltip: {
          enabled: true,
        },
      },
      yaxis: {
        tooltip: {
          enabled: true,
        },
        tickAmount: 8,
        labels: {
          formatter(value: number) {
            return value.toFixed(2);
          },
        },
      },
      dataLabels: {
        enabled: true,
        formatter(value: number) {
          return value.toFixed(2);
        },
      },
      stroke: {
        curve: "smooth",
        width: 1,
      },
    };
  }

  populateFundingCurveData() {
    this.rateData = [];
    this.discountFactorData = [];
    this.loadingFunding = true;
    this.SeriesDisabled = true;
    this.curveService
      .GetPagedList({ currency: this.currency, pageNo: 1, pageSize: 1 })
      .subscribe(
        (data) => {
          this.fundingCurveTradeDate = data.body[0].TradeDate;
          const criteria = new FundingCurveSearchCriteria();
          criteria.tradeDateStart = this.fundingCurveTradeDate;
          criteria.tradeDateEnd = this.fundingCurveTradeDate;
          criteria.currency = this.currency;
          this.curveService.GetAllByCurrency(criteria).subscribe((res) => {
            res.forEach((element) => {
              this.rateData.push({
                x: new Date(element.MaturityDate),
                y: element.Rate,
              });
            });
            this.FundingCurveChartOptions.series = [
              {
                name: "Rate",
                data: this.rateData,
              },
            ];
          });
          this.loadingFunding = false;
        },
        (err) => {
          console.log(err);
          this.emptyFunding = true;
          this.loadingFunding = false;
        }
      );
  }

  populateBAMCurveData() {
    this.loadingFx = true;
    this.fxfRateData = [];
    this._bamService.GetPagedList(1, 1).subscribe(
      (data) => {
        this.fxForwardTradedate = data.body[0].TradeDate;
        this._bamService
          .Search(
            SHORTDATE(data.body[0].TradeDate),
            SHORTDATE(data.body[0].TradeDate),
            1,
            9999
          )
          .subscribe(
            (res) => {
              res.body.forEach((element) => {
                this.fxfRateData.push({
                  x: new Date(element.MaturityDate),
                  y: element.Rate,
                });
              });
              this.BamCurveChartOptions.series = [
                {
                  name: "BAM Curve",
                  data: this.fxfRateData,
                  color: "#6d101d",
                },
              ];
              this.loadingFx = false;
            },
            (err) => {
              this.emptyFx = true;
            }
          );
      },
      (err) => {
        this.emptyFx = true;
      }
    );
  }
}
