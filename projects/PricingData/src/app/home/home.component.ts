import { Component, OnInit } from "@angular/core";
import { FundingCurveMADService } from "../funding-curve/services/fundingcurve-mad.service";
import { FundingCurveEURService } from "../funding-curve/services/fundingcurve-eur.service";
import { FundingCurveUSDService } from "../funding-curve/services/fundingcurve-usd.service";
import { FundingCurveGBPService } from "../funding-curve/services/fundingcurve-gbp.service";
import { FundingCurveJPYService } from "../funding-curve/services/fundingcurve-jpy.service";
import { CurrencyMap, Currency } from "src/app/core/models/enums/currency.enum";
import { FxforwardService } from "../fx-forward/services/fxforward.service";
import { Title } from "@angular/platform-browser";
import {
  groupBy,
  mergeMap,
  toArray,
  map,
  count,
  filter,
  every
} from "rxjs/operators";
import { from, of } from "rxjs";
import { GridPanelSeriesComponent } from "@swimlane/ngx-charts";
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { FxForwardSearchCriteria } from "../fx-forward/models/search/fxforward-search-criteria.model";
import { FundingCurveSearchCriteria } from "../funding-curve/models/search/fundingcurve-search-criteria.model";
import { PricingDataJobHistoryService } from "../job-monitor/services/job-history.service";
import { PricingDataJobHistory } from "../job-monitor/models/job-history.model";
import { PricingDataJobHistorySearchCriteria } from "../job-monitor/models/pricing-data-job-history-criteria.model";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";

@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"]
})
export class HomeComponent implements OnInit {
  constructor(
    private _titleService: Title,
    private _fcServiceMAD: FundingCurveMADService,
    private _fcServiceEUR: FundingCurveEURService,
    private _fcServiceUSD: FundingCurveUSDService,
    private _fcServiceGBP: FundingCurveGBPService,
    private _fcServiceJPY: FundingCurveJPYService,
    private _fxService: FxforwardService,
    private _jobService: PricingDataJobHistoryService,
    private _sss: SidebarStateService
  ) {}

  failedJobs: PricingDataJobHistory[] = [];
  successfulJobs: PricingDataJobHistory[] = [];

  fundingCurveTradeDate: Date;
  currency = "MAD";

  fxForwardTradedate: Date;
  currenciesMap = CurrencyMap;
  COMBOS = [
    {
      CC1: Currency.EUR,
      CC2: Currency.USD
    },
    {
      CC1: Currency.USD,
      CC2: Currency.GBP
    },
    {
      CC1: Currency.USD,
      CC2: Currency.JPY
    }
  ];
  currencyCombo;
  fxfRateData = [];
  fxfseries: any[] = [];
  fxfcolorScheme = {
    domain: ["#6d101d"]
  };



  SelectedSeries = "Rate";
  series: any[] = [];
  rateData: any[] = [];
  discountFactorData: any[] = [];
  SeriesDisabled: boolean = true;

  // NGX Graph options
  gradient = true;
  xAxis = true;
  yAxis = true;
  grdient = true;
  timeline = true;
  scale = true;
  view: any[] = [800, 300];
  mini_view: any[] = [200, 75];
  colorScheme = {
    domain: ["#106d60"]
  };
  xAxisValues = [];
  no = false;
  kpi_colorScheme = {
    domain: ["#fafafa"]
  };

  failedJobs_series = [
    {
      name: "15/09/2019",
      value: 12
    },
    {
      name: "16/09/2019",
      value: 7
    },
    {
      name: "17/09/2019",
      value: 21
    },
    {
      name: "18/09/2019",
      value: 3
    }
  ];

  ngOnInit() {
    this._sss.setIsNavDisabled(false);
    this._titleService.setTitle("CDG Capital - Pricing Data");
    this.currencyCombo = this.COMBOS[0];
    this.populateFundingCurveData();
    this.populateFxForwardData();
    this.getKpis();
  }

  ToggleSeries(toggle: boolean = true) {
    if (toggle) {
      this.SelectedSeries =
        this.SelectedSeries == "Rate" ? "DiscountFactor" : "Rate";
    }
    if (this.SelectedSeries == "Rate") {
      this.series = [
        {
          name: this.SelectedSeries,
          series: this.rateData
        }
      ];
    } else {
      this.series = [
        {
          name: this.SelectedSeries,
          series: this.discountFactorData
        }
      ];
    }
  }

  groupByDate(res) {
    let grps = [];
    res.forEach(e => {
      let obj = {
        name: e.CreatedOn,
        value: 1
      };

      if (grps.indexOf({ name: obj.name, value: 1 }) != -1) {
        grps[grps.indexOf(obj)].value += 1;
      } else {
        grps.push(obj);
      }
    });
    return grps;
  }

  populateFundingCurveData() {
    this.rateData = [];
    this.discountFactorData = [];
    switch (this.currency) {
      case "MAD":
        //MAD Data
        this.SeriesDisabled = true;
        this._fcServiceMAD.GetPagedList(1, 1).subscribe(
          data => {
            this.fundingCurveTradeDate = data.body[0].TradeDate;
            let criteria = new FundingCurveSearchCriteria();
            criteria.tradeDateStart = criteria.tradeDateEnd = this.fundingCurveTradeDate;
            this._fcServiceMAD.Search(criteria).subscribe(res => {
              res.body.forEach(element => {
                this.rateData.push({
                  name: element.MaturityDate,
                  value: element.Rate
                });
              });
              this.series = [
                {
                  name: "Rate",
                  series: this.rateData
                }
              ];
            });
          },
          err => {
            console.log(err);
          }
        );
        break;
      case "EUR":
        //EUR Data
        this.SeriesDisabled = false;
        this._fcServiceEUR.GetPagedList(1, 1).subscribe(
          data => {
            this.fundingCurveTradeDate = data.body[0].TradeDate;
            let criteria = new FundingCurveSearchCriteria();
            criteria.tradeDateStart = criteria.tradeDateEnd = this.fundingCurveTradeDate;
            this._fcServiceEUR.Search(criteria).subscribe(res => {
              res.body.forEach(element => {
                this.rateData.push({
                  name: element.MaturityDate,
                  value: element.Rate
                });
                this.discountFactorData.push({
                  name: element.MaturityDate,
                  value: element.DiscountFactor
                });
              });
              this.series = [
                {
                  name: "Rate",
                  series: this.rateData
                }
              ];
            });
          },
          err => {
            console.log(err);
          }
        );
        break;
      case "USD":
        this.SeriesDisabled = false;
        //USD Data
        this._fcServiceUSD.GetPagedList(1, 1).subscribe(
          data => {
            this.fundingCurveTradeDate = data.body[0].TradeDate;
            let criteria = new FundingCurveSearchCriteria();
            criteria.tradeDateStart = criteria.tradeDateEnd = this.fundingCurveTradeDate;
            this._fcServiceUSD.Search(criteria).subscribe(res => {
              res.body.forEach(element => {
                this.rateData.push({
                  name: element.MaturityDate,
                  value: element.Rate
                });
                this.discountFactorData.push({
                  name: element.MaturityDate,
                  value: element.DiscountFactor
                });
              });
              this.series = [
                {
                  name: "Rate",
                  series: this.rateData
                }
              ];
            });
          },
          err => {
            console.log(err);
          }
        );
        break;
    }
  }

  populateFxForwardData() {
    this.fxfRateData = [];
    this._fxService
      .GetPagedList(
        1,
        1,
        this.currencyCombo.CC1,
        this.currencyCombo.CC2
      )
      .subscribe(data => {
        this.fxForwardTradedate = data.body[0].TradeDate;
        let searchCriteria = new FxForwardSearchCriteria();
        searchCriteria.ccy1 = this.currencyCombo.CC1;
        searchCriteria.ccy2 = this.currencyCombo.CC2;
        searchCriteria.tradeDateStart = SHORTDATE(this.fxForwardTradedate);
        searchCriteria.tradeDateEnd = SHORTDATE(this.fxForwardTradedate);
        searchCriteria.maturityDateEnd = "3000-01-01";
        searchCriteria.maturityDateStart = "1990-01-01";


        this._fxService.SearchCurrency(searchCriteria).subscribe(res => {
          res.body.forEach(element => {
            this.fxfRateData.push({
              name: element.MaturityDate,
              value: element.Rate
            });
          });
          this.fxfseries = [
            {
              name: "Rate",
              series: this.fxfRateData
            }
          ];
        });
      });
  }

  getKpis() {
    this._jobService.GetAll().subscribe(res => {
      this.failedJobs = res.filter(x => x.ExceptionOccured != null);
      this.successfulJobs = res.filter(x => x.ExceptionOccured == null);
    });
  }
}
