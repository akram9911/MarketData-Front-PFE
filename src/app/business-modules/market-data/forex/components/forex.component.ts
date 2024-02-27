import { Component, ViewChild } from "@angular/core";
import { CurveSearchCriteria } from "../../rates/models/search/curve-criteria.model";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { IntraDay } from "../../common/models/intraday.model";
import { EndOfDay } from "../../common/models/endofday.model";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { ActivatedRoute } from "@angular/router";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { InternalForexTypeMap, InternalForexType } from "../../common/enums.enum";
import { Equity } from "../../configuration/models/equity/equity.model";
import { RateService } from "../../rates/services/rate.service";
import { Forex } from "../../configuration/models/forex/forex.model";
import { ForexConfigurationService } from "../../configuration/services/forex/forex-configuration.service";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { Title } from "@angular/platform-browser";
import { map, startWith, takeUntil } from "rxjs/operators";
import {
  ExportDialogComponent,
  FIELDSNAMELIST_SUFFIX,
} from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { RateExportService } from "../../rates/services/rate-export.service";
import { DetailsComponent } from "./dialogs/details/details.component";
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup } from "@angular/forms";
import { ChartComponent } from "ng-apexcharts";
import * as moment from "moment";
import * as ApexCharts from "apexcharts";
import { SNAP_TIME_VALUES } from "../../helpers/consts";
import {
  BAM_ENDOFDAY_COLUMNS,
  BAM_INTRADAY_COLUMNS,
  FORWARD_ENDOFDAY_COLUMNS,
  FORWARD_INTRADAY_COLUMNS,
  SPOT_ENDOFDAY_COLUMNS,
  SPOT_INTRADAY_COLUMNS,
} from "../columns";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { CONSTS } from "src/environments/environment.consts";

@Component({
  selector: "app-forex",
  templateUrl: "./forex.component.html",
  styleUrls: ["./forex.component.scss"],
})
export class ForexComponent extends PswCRUDComponent {
  selectedForex: number;
  rics: Forex[] = [];
  internalForexType = InternalForexType;

  // search
  criteria: CurveSearchCriteria;

  snapTimeValues = SNAP_TIME_VALUES;
  snapInterval = false;

  searchForm: UntypedFormGroup;

  /*Ric Autocomplete */
  searchRicControl = new UntypedFormControl("");
  filteredRics;

  // Apex props
  @ViewChild("chart", { static: false }) chart: ChartComponent;
  public chartOptions: Partial<ApexChartOptions>;

  constructor(
    private _route: ActivatedRoute,
    private _forexService: ForexConfigurationService,
    private _rateService: RateService,
    private _rateExportService: RateExportService,
    private _sss: SidebarStateService,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private titleService: Title,
    private fb: UntypedFormBuilder
  ) {
    super(dialog, _sss, titleService, snackBarNotification, _route);
    this.title = "Forex";
    this.criteria = new CurveSearchCriteria();
    this.expanded = true;
  }

  ngOnInit() {
    super.ngOnInit();
    this._route.params.subscribe((res) => {
      this.selectedForex = +res.type;
      this.title = InternalForexTypeMap.get(this.selectedForex);
      this.resetRics();
      this.initSearchForm();
      this.toggleDisplayedColumns();
      this.listData.data = [];
      this.isEmptyResults = false;
      this.fillLists();
      this.initChartOptions();
    });
  }

  initSearchForm(): void {
    this.searchForm = this.fb.group({
      ChainRic: [],
      InstrumentTemplate: [this.selectedForex === this.internalForexType.BAMFixing ? 'EndOfDay' : "IntraDay"],
      DssSnapTime: [],
      TradeDate: [],
      SnapTime: [],
      SnapDateStart: [],
      SnapDateEnd: [],
      TradeDateStart: [],
      TradeDateEnd: [],
    });
  }

  // Autocomplete filtering method
  private _filterRics(value: string): Forex[] {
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

  // display function for autocomplete label
  displayFn(e: Forex): string | undefined {
    return e.Description;
  }

  fillLists() {
    // depth issues
    this._forexService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isLoadingResults = false;
          this.rics = res.filter(
            (x) => x.Type == InternalForexTypeMap.get(this.selectedForex)
          );

          if (this.selectedForex == InternalForexType.Forward) {
            this.groupByCurrency();
            this.rics = this.rics.filter((x) => x.IsActive);
          }
          // this.criteria.ChainRic = [this.rics[0].Ric];

          this.filteredRics = this.searchRicControl.valueChanges.pipe(
            startWith(""),
            map((value) => this._filterRics(value))
          );
        },
        (err) => {
          this.isLoadingResults = false;
        }
      );
  }

  toggleDisplayedColumns(): void {
    switch (this.selectedForex) {
      case InternalForexType.Spot:
        this.displayedColumns = this.columns =
          this.criteria.InstrumentTemplate == "IntraDay"
            ? SPOT_INTRADAY_COLUMNS
            : SPOT_ENDOFDAY_COLUMNS;
        break;
      case InternalForexType.BAMFixing:
        this.displayedColumns = this.columns =
          this.criteria.InstrumentTemplate == "IntraDay"
            ? BAM_INTRADAY_COLUMNS
            : BAM_ENDOFDAY_COLUMNS;
        break;
      case InternalForexType.Forward:
        this.displayedColumns = this.columns =
          this.criteria.InstrumentTemplate == "IntraDay"
            ? FORWARD_INTRADAY_COLUMNS
            : FORWARD_ENDOFDAY_COLUMNS;
        break;
    }
  }

  getCurves(event?: PageEvent) {
    super.applySearchCriteria(event);
    this.criteria = this.transformCriteria();
    this.criteria.pageNo = this.pageIndex();
    this.criteria.pageSize = this.pageSize;
    this.criteria.toggleCriteria(!this.snapInterval);
    this.toggleDisplayedColumns();
    this._rateService
      .GetFixingsCurves(this.criteria)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource(
            response.body.sort((i1, i2) => (i1.ID > i2.ID ? 1 : -1))
          );
          this.updateLength(response.headers, this._rateService);
          this.generateChartData();
          this.isLoadingResults = false;
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  generateChartData(): void {
    this.isLoadingResults = true;
    this.chartOptions.series = [];
    // [[Timestamp], [O, H, L, C]]
    this.criteria.pageSize = 9999;
    this._rateService
      .GetFixingsCurves(this.criteria)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          const chartData = res.body
            .filter((x) => x.OpenPrice != null)
            .map((x) => {
              return {
                x: new Date(
                  this.criteria.InstrumentTemplate == "IntraDay"
                    ? x.DssSnapTime
                    : x.CreatedOn
                ),
                y: [x.OpenPrice, x.HighPrice, x.LowPrice, x.MidPrice],
              };
            });

          const lineData = res.body
            .filter((x) => x.OpenPrice != null)
            .map((x) => {
              return {
                x: new Date(
                  this.criteria.InstrumentTemplate == "IntraDay"
                    ? x.DssSnapTime
                    : x.CreatedOn
                ),
                y: x.MidPrice,
              };
            });

          this.chartOptions.series = [
            {
              name: this.searchRicControl.value.Description,
              data: chartData,
              type: "candlestick",
              color: "#648B1B",
            },
            {
              name: this.searchRicControl.value.Description + " evolution",
              data: lineData,
              type: "line",
              color: "#008FFB",
            },
          ];

          this.isLoadingResults = false;
        },
        (err) => {
          this.chartOptions.series = [];
        }
      );
  }

  initChartOptions(): void {
    this.chartOptions = {
      chart: {
        height: 350,
        type: "candlestick",
      },
      title: {
        text: this.title,
      },
      series: [],
      xaxis: {
        type: "datetime",
        labels: {
          format: "MMM dd",
        },
      },
      yaxis: {
        tooltip: {
          enabled: true,
        },
      },
      plotOptions: {
        candlestick: {
          colors: {
            upward: "#32EA32",
            downward: "#FE3232",
          },
          wick: {
            useFillColor: true,
          },
        },
      },
      stroke: {
        curve: ["smooth", "smooth"],
        width: [1, 1],
        colors: ["#000000", "#000000"],
      },
      tooltip: {
        shared: true,
        custom: [
          function({ seriesIndex, dataPointIndex, w }) {
            return w.globals.series[seriesIndex][dataPointIndex];
          },
          function({ seriesIndex, dataPointIndex, w }) {
            const o = w.globals.seriesCandleO[seriesIndex][dataPointIndex];
            const h = w.globals.seriesCandleH[seriesIndex][dataPointIndex];
            const l = w.globals.seriesCandleL[seriesIndex][dataPointIndex];
            const c = w.globals.seriesCandleC[seriesIndex][dataPointIndex];
            return "";
          },
        ],
      },
    };
  }

  transformCriteria(): CurveSearchCriteria {
    const formValue = { ...this.searchForm.value };
    formValue.ChainRic = Array.isArray(this.searchRicControl.value.Ric)
      ? this.searchRicControl.value.Ric
      : [this.searchRicControl.value.Ric];
    return new CurveSearchCriteria(formValue);
  }

  forwards = [];
  forwardForexes = [];
  selectedRics = [];
  groupByCurrency() {
    const groups = this.rics.reduce((groups, curr) => {
      const grp = curr.Currency.ShortName + " / " + curr.CurrencyDest.ShortName;
      if (!groups[grp]) {
        groups[grp] = {
          Label: grp,
          Children: [],
          ChainRic: [],
          Currency: curr.Currency,
          CurrencyDest: curr.CurrencyDest,
        };
      }
      groups[grp].Children.push(curr);
      groups[grp].ChainRic.push(curr.Ric);
      return groups;
    }, []);
    this.rics = [];
    this.forwards = Object.keys(groups).map((group) => {
      this.rics.push({
        ID: null,
        IsActive: groups[group].Children.filter((x) => x.IsActive).length > 0,
        Currency: groups[group].Currency,
        CurrencyDest: groups[group].CurrencyDest,
        Ric: groups[group].ChainRic,
        Description: group,
      } as Forex);
      groups[group].Children.sort((a, b) =>
        a.TenorDescription.Order < b.TenorDescription.Order ? -1 : 1
      ).forEach((element) => {
        this.rics.push(element);
      });
      return {
        Label: group,
        Children: groups[group].Children.sort((a, b) =>
          a.TenorDescription.Order < b.TenorDescription.Order ? -1 : 1
        ),
        ChainRic: groups[group].ChainRic,
        Currency: groups[group].Currency,
        CurrencyDest: groups[group].CurrencyDest,
      };
    });
    // TODO : Init the search Form with first rics Group Label
  }

  Export() {
    this.criteria = this.transformCriteria();
    this.criteria.toggleCriteria(!this.snapInterval);
    const fieldsList =
      this.criteria.InstrumentTemplate == "IntraDay"
        ? [{Label : 'IntraDay', SubModel : "Forex" }]
        : [{Label : 'EndOfDay', SubModel : "Forex" }]
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: `Export ${InternalForexTypeMap.get(this.selectedForex)}`,
        project : CONSTS.MARKET_PROJECT_NAME,
        FieldGroups: [
          {
            Label: InternalForexTypeMap.get(this.selectedForex),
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
        this._rateExportService
          .GetFixingsCurvesExport(
            this.criteria,
            InternalForexTypeMap.get(this.selectedForex) + ".xlsx",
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
        this.downloadLoading = false;
      }
    });
  }
  /**
   * Details Dialog
   * @param element
   */
  Details(element: IntraDay | EndOfDay) {
    super.Dialog(
      {
        element,
        instrumentTemplate: this.criteria.InstrumentTemplate,
        selectedForex: this.selectedForex,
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
  Audit(element: Equity) {}

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: Equity) {}

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: Equity) {}

  /**
   * Add Dialog
   */
  Add() {}
}
