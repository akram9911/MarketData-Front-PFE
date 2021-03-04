import { Component, OnInit, ViewChild } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { InternalCurveType, InternalCurveTypeMap } from "../common/enums.enum";
import { Curve } from "../configuration/models/curve/curve.model";
import { CurveService } from "../configuration/services/curve/curve.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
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
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { Title } from "@angular/platform-browser";
import {
  ExportDialogComponent,
  FIELDSNAMELIST_SUFFIX,
} from "src/app/core/ui/components/export-dialog/export-dialog.component";

import { RateExportService } from "./services/rate-export.service";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { map, startWith } from "rxjs/operators";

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
  "TradeDate",
  "ValueDate",
  "MaturityDate",
  "DssSnapTime",
  "Operations",
];

export const ENDOFDAY_COLUMNS = [
  "Ric",
  "Yield",
  "ClosePrice",
  "TradeDate",
  "StartDate",
  "MaturityDate",
  "CreatedOn",
  "Operations",
];

export const TRANSACTION_COLUMNS = [
  "Rate",
  "Volume",
  "Contributor",
  "TransactionDate",
  "TradeDate",
  "MaturityDate",
  "CreatedOn",
  "Operations",
];
export const FIXING_INTRADAY_COLUMNS = [
  "Ric",
  "RatePrimary",
  "TradeDate",
  "DssSnapTime",
  "Operations",
];
export const FIXING_ENDOFDAY_COLUMNS = [
  "Ric",
  "RateClose",
  "TradeDate",
  "CreatedOn",
  "Operations",
];

@Component({
  selector: "app-rates",
  templateUrl: "./rates.component.html",
  styleUrls: ["./rates.component.scss"],
})
export class RatesComponent extends BasicCRUDComponent {
  selectedCurve: number;
  rics: any[] = [];
  fixings: Fixing[] = [];

  //search
  criteria: CurveSearchCriteria;

  snapTimeValues = SNAP_TIME_VALUES;
  snapInterval = false;

  CURVES = InternalCurveType;

  searchForm: FormGroup;
  /*Ric Autocomplete */
  searchRicControl = new FormControl("");
  filteredRics;

  constructor(
    private _route: ActivatedRoute,
    private _curveService: CurveService,
    private _fixingService: FixingService,
    private _rateService: RateService,
    private _rateExportService: RateExportService,
    private _sss: SidebarStateService,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private titleService: Title,
    private fb: FormBuilder
  ) {
    super(dialog, _sss, titleService, snackBarNotification, _route);
    this.title = "Rates";
    this.displayedColumns = this.columns = INTRADAY_COLUMNS;
    this.criteria = new CurveSearchCriteria();
  }

  ngOnInit(): void {
    super.ngOnInit();
    this._route.params.subscribe((res) => {
      this.selectedCurve = +res.curveType;
      this.toggleDisplayedColumns();
      this.title = InternalCurveTypeMap.get(this.selectedCurve);
      this.resetRics();
      this.initSearchForm();
      this.listData.data = [];
      this.isEmptyResults = false;
      this.series = [];
      this.graphExpanded = false;
      this.expanded = true;
      this.fillLists();
    });
  }

  initSearchForm(): void {
    this.searchForm = this.fb.group({
      ChainRic: [],
      InstrumentTemplate: ["IntraDay"],
      DssSnapTime: [],
      TradeDate: [],
      SnapTime: [],
      SnapDateStart: [],
      SnapDateEnd: [],
      TradeDateStart: [],
      TradeDateEnd: [],
      CreatedOn: [],
    });
  }

  //Autocomplete filtering method
  private _filterRics(value: string): Curve[] {
    if (typeof value == "string") {
      const filterValue = value.toLowerCase();
      return this.rics.filter((x) =>
        x.Description.toLowerCase().includes(filterValue)
      );
    } else {
      this.searchForm.patchValue({
        ChainRic: value,
      });
    }
  }
  resetRics() {
    this.searchRicControl.patchValue("");
  }
  //display function for autocomplete label
  displayFn(e: Curve): string | undefined {
    return e.Description;
  }

  toggleDisplayedColumns(): void {
    switch (this.selectedCurve) {
      case InternalCurveType.Fixing:
        this.displayedColumns = this.columns =
          this.criteria.InstrumentTemplate == "IntraDay"
            ? FIXING_INTRADAY_COLUMNS
            : FIXING_ENDOFDAY_COLUMNS;
        break;
      case InternalCurveType.MoroccanBondCurve:
        this.displayedColumns = this.columns = TRANSACTION_COLUMNS;
        break;
      default:
        this.displayedColumns = this.columns =
          this.criteria.InstrumentTemplate == "IntraDay"
            ? INTRADAY_COLUMNS
            : ENDOFDAY_COLUMNS;
        break;
    }
  }

  fillLists() {
    //depth issues
    if (this.selectedCurve == InternalCurveType.Fixing) {
      this._fixingService.GetAll().subscribe(
        (res) => {
          this.rics = res;
          this.filteredRics = this.searchRicControl.valueChanges.pipe(
            startWith(""),
            map((value) => this._filterRics(value))
          );
        },
        (err) => {},
        () => {
          this.isLoadingResults = false;
        }
      );
    } else {
      this._curveService.GetPagedList(1, 9999).subscribe(
        (res) => {
          this.rics = res.body
            .map((x) =>
              x.InternalCurveType ==
              InternalCurveTypeMap.get(this.selectedCurve)
                ? new Curve(x)
                : null
            )
            .filter((x) => x != null);
          this.filteredRics = this.searchRicControl.valueChanges.pipe(
            startWith(""),
            map((value) => this._filterRics(value))
          );
        },
        (err) => {},
        () => {
          this.isLoadingResults = false;
        }
      );
    }
  }

  getCurves(event?: PageEvent) {
    this.isLoadingResults = true;
    this.listData.data = []
    this.criteria = this.transformCriteria();
    this.criteria.pageNo = this.pageIndex();

    if (event != null) {
      this.criteria.pageSize = event.pageSize;
    } else {
      this.criteria.pageSize = DEFAULT_PAGE_SIZE;
    }
    //Cancel inactive criteria interface
    if (this.selectedCurve != InternalCurveType.MoroccanBondCurve) {
      this.criteria.toggleCriteria(!this.snapInterval);
    }

    if (this.selectedCurve == InternalCurveType.Fixing) {
      if (this.criteria.InstrumentTemplate == "IntraDay") {
        this.displayedColumns = this.columns = FIXING_INTRADAY_COLUMNS;
      } else {
        this.displayedColumns = this.columns = FIXING_ENDOFDAY_COLUMNS;
      }
      this._rateService.GetFixingsCurves(this.criteria).subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource(response.body);
          this.generateGraphData(response.body);
          this.ToggleSeries(false);
          this.updateLength(response.headers, this._rateService);
          this.isLoadingResults = false;
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    } else if (this.selectedCurve === InternalCurveType.MoroccanBondCurve) {
      this.displayedColumns = TRANSACTION_COLUMNS;
      this._rateService.GetTransactionCurves(this.criteria).subscribe(
        (response) => {
          this.listData = new MatTableDataSource(response.body);
          this.generateGraphData(response.body);
          this.ToggleSeries(false);
          this.updateLength(response.headers, this._rateService);
          this.isEmptyResults = false;
          this.isLoadingResults = false;
        },
        (err) => {
          this.isEmptyResults = true;
          this.listData.data = [];
          this.isLoadingResults = false;
        }
      );
    } else {
      if (this.criteria.InstrumentTemplate == "IntraDay") {
        this.displayedColumns = this.columns = INTRADAY_COLUMNS;
      } else {
        this.displayedColumns = this.columns = ENDOFDAY_COLUMNS;
      }
      this._rateService.GetOtherCurves(this.criteria).subscribe(
        (response: HttpResponse<any>) => {
          this.listData = new MatTableDataSource(response.body);
          this.listData.sort = this.sort;
          this.updateLength(response.headers, this._rateService);
          this.generateGraphData(response.body);
          this.ToggleSeries(false);
          this.isLoadingResults = false;
          this.isEmptyResults = false;
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    }
    return event;
  }

  transformCriteria(): CurveSearchCriteria {
    let formValue = { ...this.searchForm.value };
    if (this.selectedCurve != InternalCurveType.MoroccanBondCurve) {
      formValue.ChainRic = Array.isArray(this.searchRicControl.value.ChainRic)
        ? this.searchRicControl.value.ChainRic
        : [this.searchRicControl.value.ChainRic];
    } else {
      formValue.ChainRic = Array.isArray(this.searchRicControl.value.Ric)
        ? this.searchRicControl.value.Ric
        : [this.searchRicControl.value.Ric];
    }

    return new CurveSearchCriteria(formValue);
  }

  getRicDescription(): Curve | Fixing {
    return this.rics.find((x) => x.ChainRic == this.criteria.ChainRic[0]);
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

  Export() {
    this.downloadLoading = true;
    this.criteria = this.transformCriteria();
    this.criteria.toggleCriteria(!this.snapInterval);
    const fieldsList =
      this.selectedCurve === InternalCurveType.MoroccanBondCurve
        ? this.groupLabels("TransactionCurve")
        : this.criteria.InstrumentTemplate == "IntraDay"
        ? this.groupLabels("IntraDay", "Fixing")
        : this.groupLabels("EndOfDay", "Fixing");
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: `Export ${InternalCurveTypeMap.get(this.selectedCurve)}`,
        FieldGroups: [
          {
            Label: this.criteria.InstrumentTemplate,
            GroupName: FIELDSNAMELIST_SUFFIX,
            SubGroups: fieldsList,
          },
        ],
      },
      width: "70%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.downloadLoading = true;

        if (this.selectedCurve == InternalCurveType.Fixing) {
          this._rateExportService
            .GetFixingsCurvesExport(
              this.criteria,
              InternalCurveTypeMap.get(this.selectedCurve) + ".xlsx",
              result[0][FIELDSNAMELIST_SUFFIX]
            )
            .subscribe(
              (response) => {
                this.downloadLoading = false;
              },
              (err) => {
                this.snackBarNotification.open(err.Message);
              }
            );
        } else if (this.selectedCurve === InternalCurveType.MoroccanBondCurve) {
          if (
            this.criteria.TradeDate != null ||
            this.criteria.TradeDateStart != null ||
            this.criteria.TradeDateEnd != null ||
            this.criteria.CreatedOn != null
          ) {
            this._rateExportService
              .GetTransactionCurvesExport(
                this.criteria,
                InternalCurveTypeMap.get(this.selectedCurve) + ".xlsx",
                result[0][FIELDSNAMELIST_SUFFIX]
              )
              .subscribe(
                (response) => {
                  this.downloadLoading = false;
                },
                (err) => {
                  this.snackBarNotification.open(err.Message);
                }
              );
          } else {
            //error
          }
        } else {
          this._rateExportService
            .GetOtherCurvesExport(
              this.criteria,
              InternalCurveTypeMap.get(this.selectedCurve) + ".xlsx",
              result[0][FIELDSNAMELIST_SUFFIX]
            )
            .subscribe(
              (response) => {
                this.downloadLoading = false;
              },
              (err) => {
                this.snackBarNotification.open(err.Message);
              }
            );
        }
        this.downloadLoading = false;
      }
    });
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: Curve) {
    super.Dialog(
      {
        element: element,
        instrumentTemplate: this.criteria.InstrumentTemplate,
        moroccanCurve:
          this.selectedCurve == InternalCurveType.MoroccanBondCurve
            ? true
            : false,
        selectedCurve: this.selectedCurve,
      },
      DetailsComponent,
      (result) => {
        //
      },
      "60%",
      "70%"
    );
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
