import { Component, OnInit, ViewChild } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { InternalCurveType, InternalCurveTypeMap } from "../common/enums.enum";
import { Curve } from "../configuration/models/curve/curve.model";
import { CurveService } from "../configuration/services/curve/curve.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { ExportType } from "mat-table-exporter";
import { HttpHeaders, HttpResponse } from "@angular/common/http";
import { RateService } from "./services/rate.service";
import { IntraDay } from "../common/models/intraday.model";
import { CurveSearchCriteria } from "./models/search/curve-criteria.model";
import * as moment from "moment";
import { TransactionCurveService } from "./services/transaction-curve.service";
import { TransactionCurve } from "./models/transactional-curve.model";
import { FixingService } from "../configuration/services/fixing/fixing.service";
import { Fixing } from "../configuration/models/fixing/fixing.model";
import { interval } from "rxjs";
import { IntradayService } from "../common/services/intraday.service";
import { EndOfDayService } from "../common/services/endofday.service";
import { EndOfDay } from "../common/models/endofday.model";
import { GraphHelpers } from "src/app/core/graphs/graph-helpers";
import { DetailsComponent } from "./dialogs/details/details.component";
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

export const SNAP_TIME_VALUES = [
  "00:00:00",
  "00:30:00",
  "01:00:00",
  "01:30:00",
  "02:00:00",
  "02:30:00",
  "03:00:00",
  "03:30:00",
  "04:00:00",
  "04:30:00",
  "05:00:00",
  "05:30:00",
  "06:00:00",
  "06:30:00",
  "07:00:00",
  "07:30:00",
  "08:00:00",
  "08:30:00",
  "09:00:00",
  "09:30:00",
  "10:00:00",
  "10:30:00",
  "11:00:00",
  "11:30:00",
  "12:00:00",
  "12:30:00",
  "13:00:00",
  "13:30:00",
  "14:00:00",
  "14:30:00",
  "15:00:00",
  "15:30:00",
  "16:00:00",
  "16:30:00",
  "17:00:00",
  "17:30:00",
  "18:00:00",
  "18:30:00",
  "19:00:00",
  "19:30:00",
  "20:00:00",
  "20:30:00",
  "21:00:00",
  "21:30:00",
  "22:00:00",
  "22:30:00",
  "23:00:00",
  "23:30:00",
];

export const INTRADAY_COLUMNS = [
  "Ric",
  "Rate",
  "Discount",
  "MaturityDate",
  "ValueDate",
  "TradeDate",
  "DssSnapTime",
  "Operations",
];

export const ENDOFDAY_COLUMNS = [
  "Ric",
  "Yield",
  "ClosePrice",
  "MaturityDate",
  "StartDate",
  "TradeDate",
  "CreatedOn",
  "Operations",
];

export const TRANSACTION_COLUMNS = [
  "Rate",
  "Volume",
  "Contributor",
  "MaturityDate",
  "TransactionDate",
  "TradeDate",
  "CreatedOn",
  "Operations",
];
export const FIXING_INTRADAY_COLUMNS = [
  "Ric",
  "Rate",
  "TradeDate",
  "DssSnapTime",
  "Operations",
];
export const FIXING_ENDOFDAY_COLUMNS = [
  "Ric",
  "ClosePrice",
  "TradeDate",
  "CreatedOn",
  "Operations",
];

@Component({
  selector: "app-rates",
  templateUrl: "./rates.component.html",
  styleUrls: ["./rates.component.scss"],
})
export class RatesComponent implements OnInit {
  selectedCurve: number;
  chainRics: Curve[] = [];
  fixings: Fixing[] = [];

  //search
  criteria: CurveSearchCriteria;

  snapTimeValues = SNAP_TIME_VALUES;
  snapInterval = false;

  CURVES = InternalCurveType;

  title = "";
  /**
   * Mat Table DataSource
   */
  listData: MatTableDataSource<IntraDay | TransactionCurve | Fixing | EndOfDay>;
  /**
   * Spinner running boolean flag
   */
  isLoadingResults: boolean = false;
  /**
   * Empty data boolean flag
   */
  isEmptyResults: boolean = false;
  /**
   * Displayed columns in the MAT Table
   */
  displayedColumns: string[] = INTRADAY_COLUMNS;

  expanded = true;
  graphExpanded = false;

  /**
   * Paginator view child
   */
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  /**
   * Sort view child
   */
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  length = 0;
  pageSize = DEFAULT_PAGE_SIZE;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;

  /**
   * Exporter Enum --PROD ISSUE
   */
  exportTypes = ExportType;

  constructor(
    private _route: ActivatedRoute,
    private _curveService: CurveService,
    private _fixingService: FixingService,
    private _rateService: RateService,
    private _sss: SidebarStateService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.criteria = new CurveSearchCriteria();
    this._sss.setIsNavDisabled(false);
    this._route.params.subscribe((res) => {
      this.selectedCurve = +res.curveType;
      this.title = "Rates - " + InternalCurveTypeMap.get(this.selectedCurve);
      this.listData = new MatTableDataSource([]);
      this.series = [];
      this.graphExpanded = false;
      this.expanded = true;
      this.fillLists();
    });
  }

  initSearchCriteria() {
    this.criteria.InstrumentTemplate = "IntraDay";
    this.SeriesDisabled = false;
    switch (this.selectedCurve) {
      case InternalCurveType.BondCurve:
        this.criteria.ChainRic = this.chainRics.find(
          (x) => x.Description == "GOV US"
        ).ChainRic;

        break;
      case InternalCurveType.SwapCurve:
        this.criteria.ChainRic = this.chainRics.find(
          (x) => x.Description == "EUR OIS"
        ).ChainRic;
        break;
      case InternalCurveType.CurrencyBasisCurve:
        this.criteria.ChainRic = this.chainRics.find(
          (x) => x.Description == "EUR USD OIS"
        ).ChainRic;
        break;
      case InternalCurveType.MoroccanBondCurve:
        this.displayedColumns = TRANSACTION_COLUMNS;
        this.SeriesDisabled = true;
        break;
      case InternalCurveType.Fixing:
        this.criteria.ChainRic = this.fixings.find(
          (x) => x.Description == "EONIA"
        ).Ric;
        break;
    }
  }

  fillLists() {
    //depth issues
    if (this.selectedCurve == InternalCurveType.Fixing) {
      this._fixingService.GetAll().subscribe((res) => {
        this.fixings = res;
        this.initSearchCriteria();
      });
    } else {
      this._curveService.GetPagedList(1, 9999).subscribe((res) => {
        this.chainRics = res.body
          .map((x) =>
            x.InternalCurveType == InternalCurveTypeMap.get(this.selectedCurve)
              ? new Curve(x)
              : null
          )
          .filter((x) => x != null);
        this.initSearchCriteria();
      });
    }
  }

  getCurves(event?: PageEvent) {
    this.isLoadingResults = true;
    this.criteria.pageNo = this.pageIndex();
    if (event != null) {
      this.pageSize = event.pageSize;
    } else {
      this.criteria.pageSize = DEFAULT_PAGE_SIZE;
    }

    if (this.selectedCurve == InternalCurveType.Fixing) {
      if (this.criteria.InstrumentTemplate == "IntraDay") {
        this.displayedColumns = FIXING_INTRADAY_COLUMNS;
      } else {
        this.displayedColumns = FIXING_ENDOFDAY_COLUMNS;
      }
      this._rateService.GetFixingsCurves(this.criteria).subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource(
            response.body.sort((i1, i2) =>
              i1.MaturityDate > i2.MaturityDate ? 1 : -1
            )
          );
          this.generateGraphData(response);
          this.ToggleSeries(false);
          this.updateLength(response.headers);

          this.isLoadingResults = false;
        },
        (err) => {
          this.listData = new MatTableDataSource([]);
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    } else if (this.selectedCurve === InternalCurveType.MoroccanBondCurve) {
      this.displayedColumns = TRANSACTION_COLUMNS;
      if (
        this.criteria.TradeDate != null ||
        this.criteria.TradeDateStart != null ||
        this.criteria.TradeDateEnd != null ||
        this.criteria.CreatedOn != null
      ) {
        this._rateService.GetTransactionCurves(this.criteria).subscribe(
          (response) => {
            this.isEmptyResults = false;
            this.listData = new MatTableDataSource(
              response.body.sort((a, b) => (a.CreatedOn > b.CreatedOn ? -1 : 1))
            );
            this.generateGraphData(response.body);
            this.ToggleSeries(false);
            this.updateLength(response.headers);

            this.isLoadingResults = false;
          },
          (err) => {
            this.isEmptyResults = true;
            this.listData = new MatTableDataSource([]);
            this.isLoadingResults = false;
          }
        );
      } else {
        this.isEmptyResults = true;
        this.isLoadingResults = false;
        this.listData = new MatTableDataSource([]);
      }
    } else {
      if (this.criteria.InstrumentTemplate == "IntraDay") {
        this.displayedColumns = INTRADAY_COLUMNS;
      } else {
        this.displayedColumns = ENDOFDAY_COLUMNS;
      }
      this._rateService.GetOtherCurves(this.criteria).subscribe(
        (response: HttpResponse<any>) => {
          this.isLoadingResults = false;
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource(
            response.body.sort((i1, i2) =>
              i1.MaturityDate > i2.MaturityDate ? 1 : -1
            ) //TODO add sort by createdOn
          );
          this.listData.sort = this.sort;
          this.updateLength(response.headers);

          this.generateGraphData(response.body);
          this.ToggleSeries(false);
        },
        (err) => {
          this.listData = new MatTableDataSource([]);
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    }
    return event;
  }

  updateLength(headers: HttpHeaders) {
    if (headers.has("X-Total-Count-Found")) {
      this.length = Number(headers.get("X-Total-Count-Found"));
    } else {
      return 100;
    }
  }

  /**
   * Update the pagination current index
   */
  pageIndex(): number {
    if (this.paginator.pageIndex != null) {
      return this.paginator.pageIndex + 1;
    }
    return 1;
  }

  getRicDescription(): Curve | Fixing {
    return (
      this.chainRics.find((x) => x.ChainRic == this.criteria.ChainRic) ||
      this.fixings.find((x) => x.Ric == this.criteria.ChainRic)
    );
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

  /**
   * Details Dialog
   * @param element
   */
  Details(element: Curve) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element,
        instrumentTemplate: this.criteria.InstrumentTemplate,
        moroccanCurve:
          this.selectedCurve == InternalCurveType.MoroccanBondCurve
            ? true
            : false,
      },
      width: "40%",
      height: "70%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getCurves();
      }
    });
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: Curve) {}

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: Curve) {}

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: Curve) {}

  /**
   * Add Dialog
   */
  Add() {}
}
