import { RateService } from "projects/MarketData/src/app/rates/services/rate.service";
import { Component, OnInit } from "@angular/core";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { Title } from "@angular/platform-browser";
import { GraphHelpers } from "src/app/core/graphs/graph-helpers";
import { CurveSearchCriteria } from "../rates/models/search/curve-criteria.model";
import { InternalCurveType, InternalCurveTypeMap } from "../common/enums.enum";
import { Curve } from "../configuration/models/curve/curve.model";
import { CurveService } from "../configuration/services/curve/curve.service";
import { FixingService } from "../configuration/services/fixing/fixing.service";
import { HttpResponse } from "@angular/common/http";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"],
})
export class HomeComponent implements OnInit {
  selectedCurve: number;
  chainRics: Curve[] = [];
  //search
  criteria: CurveSearchCriteria;
  CURVES = InternalCurveType;

  isLoading = false;

  constructor(
    private _sss: SidebarStateService,
    private title: Title,
    private _curveService: CurveService,
    private _fixingService: FixingService,
    private _rateService: RateService
  ) {
    this.criteria = new CurveSearchCriteria();
  }

  ngOnInit() {
    this._sss.setIsNavDisabled(false);
    this.title.setTitle("CDG Capital - Market Data Dashboard");
    this.fillLists();
    this.initChartOptions();
    this._sss.NavToogle$.asObservable().subscribe((res) => {
      this.refreshData();
    });
  }

  fillLists() {
    //depth issues
    this.isLoading = true;
    this._curveService.GetPagedList(1, 9999).subscribe(
      (res) => {
        this.chainRics = res.body
          .map((x) =>
            x.InternalCurveType == "BondCurve" ? new Curve(x) : null
          )
          .filter((x) => x != null);
        this.criteria.ChainRic = [
          this.chainRics.find((x) => x.Description == "GOV US").ChainRic,
        ];

        this.criteria.InstrumentTemplate = "IntraDay";
        this.getCurves();
      },
      (err) => {}
    );
  }

  getCurves() {
    this.isLoading = true;
    this.criteria.pageNo = 1;
    this.criteria.pageSize = 9999;
    this._rateService.GetOtherCurves(this.criteria).subscribe(
      (response: HttpResponse<any>) => {
        this.generateGraphData(
          response.body.sort((i1, i2) =>
            i1.MaturityDate > i2.MaturityDate ? 1 : -1
          )
        );
        this.isLoading = false;
      },
      (err) => {
        this.isLoading = false;
        this.chartOptions.series = [];
      }
    );
  }

  refreshData() {
    this.chartOptions.series = [...this.chartOptions.series];
  }

  rateData = [];
  discountFactorData = [];
  SeriesDisabled = false;
  rateChecked = true;

  public chartOptions: Partial<ApexChartOptions>;

  generateGraphData(data: any[]) {
    this.rateData = [];
    data.forEach((element) => {
      this.rateData.push({
        x: new Date(element.MaturityDate),
        y:
          this.selectedCurve == InternalCurveType.MoroccanBondCurve
            ? element.Rate
            : this.criteria.InstrumentTemplate == "IntraDay"
            ? element.PrimaryActivity
            : element.Yield,
      });

      this.chartOptions.series = [
        {
          name: "Rate",
          data: this.rateData,
        },
      ];
    });
  }

  initChartOptions(): void {
    this.chartOptions = {
      chart: {
        height: 200,
        type: "area",
      },
      series: [],
      xaxis: {
        type: "datetime",
        labels: {
          show : false,
          format: "MMM dd yyyy",
        },
      },
      yaxis: {
        tooltip: {
          enabled: true,
        },
      },
      dataLabels: {
        enabled: false,
      }
    };
  }
}
