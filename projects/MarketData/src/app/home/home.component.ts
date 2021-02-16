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
import { last } from 'rxjs/operators';
import { environment } from "src/environments/environment";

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

  isLoading = false

  constructor(
    private _sss: SidebarStateService,
    private title: Title,
    private _curveService: CurveService,
    private _fixingService: FixingService,
    private _rateService: RateService,

  ) {
    this.criteria = new CurveSearchCriteria();
  }

  ngOnInit() {
    this._sss.setIsNavDisabled(false);
    this.title.setTitle("CDG Capital - Market Data Dashboard");
    this.fillLists();
    this._sss.NavToogle$.asObservable().subscribe(res => {
      this.refreshData()
    })
  }

  fillLists() {
    //depth issues
    this.isLoading = true;
    this._curveService.GetPagedList(1, 9999).subscribe(
      (res) => {
        this.chainRics = res.body
          .map((x) =>
            x.InternalCurveType == "BondCurve"
              ? new Curve(x)
              : null
          )
          .filter((x) => x != null);
        this.criteria.ChainRic = [this.chainRics.find(
          (x) => x.Description == "GOV US"
        ).ChainRic];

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
        this.generateGraphData(response.body.sort((i1, i2) =>
        i1.MaturityDate > i2.MaturityDate ? 1 : -1
      ));
        this.ToggleSeries(false);
        this.isLoading = false;
      },
      (err) => {}
    );
  }

  refreshData() {
    this.series = [...this.series];
  }



  // NGX Graph options
  gradient = true;
  xAxis = true;
  yAxis = true;
  grdient = true;
  timeline = false;
  view: any[] = [1300, 300];
  colorScheme = {
    domain: ["#106d60"],
  };
  xAxisTicks = [];
  series: any[] = [];
  SelectedSeries = "Rate";
  rateData = [];
  discountFactorData = [];
  SeriesDisabled = false;
  rateChecked = true;

  xtickformat = GraphHelpers.xTickDateFormat;

  generateGraphData(data: any[]) {
    this.rateData = [];
    this.discountFactorData = [];
    this.xAxisTicks = GraphHelpers.generateXAxisTicks(data, 10, "MaturityDate");
    data.forEach((element) => {
      this.rateData.push({
        //name : formatDate(element.MaturityDate,'short','fr'),
        name: element.MaturityDate,
        value:
          this.selectedCurve == InternalCurveType.MoroccanBondCurve
            ? element.Rate
            : this.criteria.InstrumentTemplate == "IntraDay"
            ? element.PrimaryActivity
            : element.Yield,
        data: element,
      });

      this.discountFactorData.push({
        //name : formatDate(element.MaturityDate,'short','fr'),
        name: element.MaturityDate,
        value:
          this.criteria.InstrumentTemplate == "IntraDay"
            ? element.SecondaryActivity
            : element.ClosePrice,
        data: element,
      });
    });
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
          series: this.rateData,
        },
      ];
    } else {
      this.series = [
        {
          name: this.SelectedSeries,
          series: this.discountFactorData,
        },
      ];
    }
  }
}
