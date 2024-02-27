import { Component, ViewChild } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { InternalCurveType, InternalCurveTypeMap } from "../../common/enums.enum";
import { Curve } from "../../configuration/models/curve/curve.model";
import { CurveService } from "../../configuration/services/curve/curve.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { HttpResponse } from "@angular/common/http";
import { RateService } from "../services/rate.service";
import { CurveSearchCriteria } from "../models/search/curve-criteria.model";
import { FixingService } from "../../configuration/services/fixing/fixing.service";
import { Fixing } from "../../configuration/models/fixing/fixing.model";
import { DetailsComponent } from "./dialogs/details/details.component";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { Title } from "@angular/platform-browser";
import {
  ExportDialogComponent,
  FIELDSNAMELIST_SUFFIX,
} from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { RateExportService } from "../services/rate-export.service";
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup } from "@angular/forms";
import { map, startWith } from "rxjs/operators";
import { SNAP_TIME_VALUES } from "../../helpers/consts";
import {
  ENDOFDAY_COLUMNS,
  FIXING_ENDOFDAY_COLUMNS,
  FIXING_INTRADAY_COLUMNS,
  INTRADAY_COLUMNS,
  TRANSACTION_COLUMNS,
} from "../columns";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { CONSTS } from "src/environments/environment.consts";
import { MatLegacyCheckboxChange as MatCheckboxChange } from "@angular/material/legacy-checkbox";
import { MatLegacyInput as MatInput } from "@angular/material/legacy-input";
import { MatDatepicker } from "@angular/material/datepicker";
import { Moment } from "moment";

@Component({
  selector: "app-rates",
  templateUrl: "./rates.component.html",
  styleUrls: ["./rates.component.scss"],
})
export class RatesComponent extends PswCRUDComponent {
  selectedCurve: number;
  rics: any[] = [];
  fixings: Fixing[] = [];

  // search
  criteria: CurveSearchCriteria;

  snapTimeValues = SNAP_TIME_VALUES;
  snapInterval = false;

  CURVES = InternalCurveType;

  searchForm: UntypedFormGroup;
  /*Ric Autocomplete */
  searchRicControl = new UntypedFormControl("");
  filteredRics;

  tableExpanded = false;

  // Apex charts
  public chartOptions: Partial<ApexChartOptions>;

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
    private fb: UntypedFormBuilder
  ) {
    super(dialog, _sss, titleService, snackBarNotification, _route);
    this.title = "Rates";
    this.displayedColumns = this.columns = INTRADAY_COLUMNS;
    this.criteria = new CurveSearchCriteria();
  }

  /**
   * OnInit implementation using the base super call
   */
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
      this.graphExpanded = false;
      this.expanded = true;
      this.fillLists();
      this.initChartOptions();
    });
  }

  /**
   * init search form controls
   */
  initSearchForm(): void {
    this.searchForm = this.fb.group({
      ChainRic: [],
      InstrumentTemplate: [
        this.selectedCurve === this.CURVES.Fixing ? "EndOfDay" : "IntraDay",
      ],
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

  /**
   * init Apex Chart options
   */
  initChartOptions(): void {
    this.chartOptions = {
      chart: {
        height: 350,
        type: "line",
      },
      series: [],
      xaxis: {
        type: "datetime",
        labels: {
          format: "MMM yyyy",
        },
      },
      yaxis: {
        tooltip: {
          enabled: true,
        },
      },
      stroke: {
        curve: "smooth",
      },
      markers: {
        size: [4, 7],
        hover: {
          size: 10,
        },
      },
      tooltip: {
        followCursor: false,
        theme: "dark",
        x: {
          show: false,
        },
        marker: {
          show: false,
        },
        y: {
          title: {
            formatter() {
              return "";
            },
          },
        },
      },
    };
  }

  /**
   * autocomplete filtering method
   * @param value : string
   * @returns Curve[]
   */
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

  /**
   * reset autocomplete control
   */
  resetRics() {
    this.searchRicControl.patchValue("");
  }

  /**
   * display function for autocomplete label
   * @param e : Curve
   * @returns string
   */
  displayFn(e: Curve): string | undefined {
    return e.Description;
  }

  /**
   * toggle display columns in datatable according to insturment template
   */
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

  /**
   * init search form lists
   */
  fillLists() {
    // depth issues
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

  /**
   * get Rates Data using 3 service calls (fixing, moroccan, other)
   * @param event : PageEvent object for pagination
   * @returns
   */
  getCurves(event?: PageEvent) {
    super.applySearchCriteria(event);
    this.listData.data = [];
    this.criteria = this.transformCriteria();
    this.criteria.pageNo = this.pageIndex();
    this.criteria.pageSize = this.pageSize;
    // Cancel inactive criteria interface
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
          this.generateChartData();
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
          this.generateChartData();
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
          this.generateChartData();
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

  /**
   * transform CurveCriteria to add autocomplete control value (rics control)
   * @returns CurveSearchCriteria
   */
  transformCriteria(): CurveSearchCriteria {
    const formValue = { ...this.searchForm.value };
    if (this.selectedCurve === InternalCurveType.Fixing) {
      formValue.ChainRic = Array.isArray(this.searchRicControl.value.Ric)
        ? this.searchRicControl.value.Ric
        : [this.searchRicControl.value.Ric];
    } else {
      formValue.ChainRic = Array.isArray(this.searchRicControl.value.ChainRic)
        ? this.searchRicControl.value.ChainRic
        : [this.searchRicControl.value.ChainRic];
    }

    return new CurveSearchCriteria(formValue);
  }

  /**
   * generate series for Apex Charts
   */
  generateChartData(): void {
    console.log(this.criteria);
    if (
      this.criteria.InstrumentTemplate !== null ||
      this.criteria.TradeDate !== null ||
      this.criteria.TradeDateStart !== null ||
      this.criteria.CreatedOn
    ) {
      this.isLoadingResults = true;
      this.criteria.pageSize = 99999;
      if (this.selectedCurve == InternalCurveType.Fixing) {
        this._rateService.GetFixingsCurves(this.criteria).subscribe(
          (response) => {
            const rateData = response.body.map((x) => {
              return {
                x: new Date(x.MaturityDate),
                y:
                  this.selectedCurve == InternalCurveType.MoroccanBondCurve
                    ? x.Rate
                    : this.criteria.InstrumentTemplate == "IntraDay"
                    ? x.PrimaryActivity
                    : x.Yield,
              };
            });

            this.chartOptions.series = [
              {
                name: this.searchRicControl.value.Description + " Rate",
                data: rateData,
                type: "line",
                color: "#008FFB",
              },
            ];

            this.isLoadingResults = false;
          },
          (err) => {
            this.isLoadingResults = false;
          }
        );
      } else if (this.selectedCurve === InternalCurveType.MoroccanBondCurve) {
        this._rateService.GetTransactionCurves(this.criteria).subscribe(
          (response) => {
            const rateData = response.body.map((x) => {
              return {
                x: new Date(x.MaturityDate),
                y: x.Rate,
              };
            });

            this.chartOptions.series = [
              {
                name: this.searchRicControl.value.Description + " Rate",
                data: rateData,
                type: "line",
                color: "#008FFB",
              },
            ];

            this.isLoadingResults = false;
          },
          (err) => {
            this.isLoadingResults = false;
          }
        );
      } else {
        this._rateService.GetOtherCurves(this.criteria).subscribe(
          (response: HttpResponse<any>) => {
            const rateData = response.body.map((x) => {
              return {
                x: new Date(x.MaturityDate),
                y:
                  this.selectedCurve == InternalCurveType.MoroccanBondCurve
                    ? x.Rate
                    : this.criteria.InstrumentTemplate == "IntraDay"
                    ? x.PrimaryActivity
                    : x.Yield,
              };
            });

            this.chartOptions.series = [
              {
                name: this.searchRicControl.value.Description + " Rate",
                data: rateData,
                type: "line",
                color: "#008FFB",
              },
            ];
          },
          (err) => {
            this.isLoadingResults = false;
          }
        );
      }
    }
  }

  /**
   * Export data using the generic export dialog implementation
   */
  Export() {
    this.criteria = this.transformCriteria();
    this.criteria.toggleCriteria(!this.snapInterval);
    const fieldsList =
      this.selectedCurve === InternalCurveType.MoroccanBondCurve
        ? [{ Label: "TransactionCurve" }]
        : this.criteria.InstrumentTemplate == "IntraDay"
        ? [{ Label: "IntraDay", SubModel: "Fixing" }]
        : [{ Label: "EndOfDay", SubModel: "Fixing" }];
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: `Export ${InternalCurveTypeMap.get(this.selectedCurve)}`,
        project: CONSTS.MARKET_PROJECT_NAME,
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
            // error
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
   * @param element : Curve
   */
  Details(element: Curve) {
    super.Dialog(
      {
        element,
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

  @ViewChild(MatDatepicker)
  TD: MatDatepicker<Moment>;
  @ViewChild(MatDatepicker)
  TradeDateStart: MatDatepicker<Moment>;
  @ViewChild(MatDatepicker)
  TradeDateEnd: MatDatepicker<Moment>;

  resetDatePicker(swap: boolean) {
    if (!swap) {
      this.TradeDateStart.select(undefined);
      this.TradeDateEnd.select(undefined);
    } else {
      this.TD.select(undefined);
    }
  }
  onChkSwapFilterChange(ob: MatCheckboxChange) {
    this.snapInterval = !this.snapInterval;
    this.resetDatePicker(ob.checked);
  }
}
