import { Component, OnInit, ViewChild } from "@angular/core";
import { FundingCurveMADService } from "../funding-curve/services/fundingcurve-mad.service";
import { FundingCurveEURService } from "../funding-curve/services/fundingcurve-eur.service";
import { FundingCurveUSDService } from "../funding-curve/services/fundingcurve-usd.service";
import { FundingCurveGBPService } from "../funding-curve/services/fundingcurve-gbp.service";
import { FundingCurveJPYService } from "../funding-curve/services/fundingcurve-jpy.service";
import { FxforwardService } from "../fx-forward/services/fxforward.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { FxForwardSearchCriteria } from "../fx-forward/models/search/fxforward-search-criteria.model";
import { FundingCurveSearchCriteria } from "../funding-curve/models/search/fundingcurve-search-criteria.model";
import { PricingDataJobHistoryService } from "../job-monitor/services/job-history.service";
import { PricingDataJobHistory } from "../job-monitor/models/job-history.model";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { Currency, CurrencyMap } from "../common/enums/currency.enum";
import { ChartComponent } from "ng-apexcharts";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";

@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"],
})
export class HomeComponent implements OnInit {
  constructor(
    private _titleService: Title,
    private _fcServiceMAD: FundingCurveMADService,
    private _fcServiceEUR: FundingCurveEURService,
    private _fcServiceUSD: FundingCurveUSDService,
    private _fxService: FxforwardService,
    private _sss: SidebarStateService
  ) {
    this._sss.NavToogle$.asObservable().subscribe((res) => {
      this.FundingCurveChartOptions.series = [
        ...this.FundingCurveChartOptions.series,
      ];
      this.FxForwardChartOptions.series = [
        ...this.FxForwardChartOptions.series,
      ];
    });
  }

  fundingCurveTradeDate: Date;
  currency = "MAD";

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
  SeriesDisabled: boolean = true;

  public FundingCurveChartOptions: Partial<ApexChartOptions>;
  public FxForwardChartOptions: Partial<ApexChartOptions>;

  @ViewChild("FundingCurveChart") FundingCurveChart: ChartComponent;

  ngOnInit() {
    this._sss.setIsNavDisabled(false);
    this._titleService.setTitle("CDG Capital - Pricing Data");
    this.currencyCombo = this.COMBOS[0];
    this.initChartOptions();
    this.populateFundingCurveData();
    this.populateFxForwardData();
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
          formatter: function (value: number) {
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
        formatter: function (value: number) {
          return value.toFixed(2);
        },
      },
    };

    this.FxForwardChartOptions = {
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
          formatter: function (value: number) {
            return value.toFixed(2);
          },
        },
      },
      dataLabels: {
        enabled: true,
        formatter: function (value: number) {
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
    switch (this.currency) {
      case "MAD":
        //MAD Data
        this.SeriesDisabled = true;
        this._fcServiceMAD.GetPagedList(1, 1).subscribe(
          (data) => {
            this.fundingCurveTradeDate = data.body[0].TradeDate;
            let criteria = new FundingCurveSearchCriteria();
            criteria.tradeDateStart = this.fundingCurveTradeDate;
            criteria.tradeDateEnd = this.fundingCurveTradeDate;
            this._fcServiceMAD.Search(criteria).subscribe((res) => {
              res.body.forEach((element) => {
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
        break;
      case "EUR":
        //EUR Data
        this.SeriesDisabled = false;
        this._fcServiceEUR.GetPagedList(1, 1).subscribe(
          (data) => {
            this.fundingCurveTradeDate = data.body[0].TradeDate;
            let criteria = new FundingCurveSearchCriteria();
            criteria.tradeDateStart = criteria.tradeDateEnd =
              this.fundingCurveTradeDate;
            this._fcServiceEUR.Search(criteria).subscribe((res) => {
              res.body.forEach((element) => {
                this.rateData.push({
                  x: new Date(element.MaturityDate),
                  y: element.Rate,
                });
                this.discountFactorData.push({
                  x: new Date(element.MaturityDate),
                  y: element.DiscountFactor,
                });
              });
              this.FundingCurveChartOptions.series = [
                {
                  name: "Rate",
                  data: this.rateData,
                },
                /* {
                  name: "Discount Factor",
                  data: this.discountFactorData,
                }, */
              ];
            });
            this.loadingFunding = false;
          },
          (err) => {
            console.log(err);
            this.emptyFunding = true;
          }
        );
        break;
      case "USD":
        this.SeriesDisabled = false;
        //USD Data
        this._fcServiceUSD.GetPagedList(1, 1).subscribe(
          (data) => {
            this.fundingCurveTradeDate = data.body[0].TradeDate;
            let criteria = new FundingCurveSearchCriteria();
            criteria.tradeDateStart = criteria.tradeDateEnd =
              this.fundingCurveTradeDate;
            this._fcServiceUSD.Search(criteria).subscribe((res) => {
              res.body.forEach((element) => {
                this.rateData.push({
                  x: new Date(element.MaturityDate),
                  y: element.Rate,
                });
                this.discountFactorData.push({
                  x: new Date(element.MaturityDate),
                  y: element.DiscountFactor,
                });
              });
              this.FundingCurveChartOptions.series = [
                {
                  name: "Rate",
                  data: this.rateData,
                },
                /*  {
                  name: "Discount Factor",
                  data: this.discountFactorData,
                }, */
              ];
            });
            this.loadingFunding = false;
          },
          (err) => {
            console.log(err);
            this.emptyFunding = true;
          }
        );
        break;
    }
  }

  populateFxForwardData() {
    this.loadingFx = true;
    this.fxfRateData = [];
    this._fxService
      .GetPagedList(1, 1, this.currencyCombo.CC1, this.currencyCombo.CC2)
      .subscribe(
        (data) => {
          this.fxForwardTradedate = data.body[0].TradeDate;
          let searchCriteria = new FxForwardSearchCriteria();
          searchCriteria.ccy1 = this.currencyCombo.CC1;
          searchCriteria.ccy2 = this.currencyCombo.CC2;
          searchCriteria.tradeDateStart = SHORTDATE(this.fxForwardTradedate);
          searchCriteria.tradeDateEnd = SHORTDATE(this.fxForwardTradedate);
          searchCriteria.maturityDateEnd = "3000-01-01";
          searchCriteria.maturityDateStart = "1990-01-01";

          this._fxService.SearchCurrency(searchCriteria).subscribe(
            (res) => {
              res.body.forEach((element) => {
                this.fxfRateData.push({
                  x: new Date(element.MaturityDate),
                  y: element.Rate,
                });
              });
              this.FxForwardChartOptions.series = [
                {
                  name: "Rate",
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
