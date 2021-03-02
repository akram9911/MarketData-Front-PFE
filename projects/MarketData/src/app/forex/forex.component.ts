import { Component } from "@angular/core";
import { CurveSearchCriteria } from "../rates/models/search/curve-criteria.model";
import { SNAP_TIME_VALUES } from "../rates/rates.component";
import {
  MatTableDataSource,
  PageEvent,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
import { IntraDay } from "../common/models/intraday.model";
import { EndOfDay } from "../common/models/endofday.model";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { ActivatedRoute } from "@angular/router";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { InternalForexTypeMap, InternalForexType } from "../common/enums.enum";
import { Equity } from "../configuration/models/equity/equity.model";
import { RateService } from "../rates/services/rate.service";
import { Forex } from "../configuration/models/forex/forex.model";
import { ForexConfigurationService } from "../configuration/services/forex/forex-configuration.service";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { Title } from "@angular/platform-browser";
import { takeUntil } from "rxjs/operators";
import {
  ExportDialogComponent,
  FIELDSNAMELIST_SUFFIX,
} from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { RateExportService } from "../rates/services/rate-export.service";
import { DetailsComponent } from "./dialogs/details/details.component";

export const SPOT_INTRADAY_COLUMNS = [
  "Ric",
  "MidPrice",
  "ValueDate",
  "TradeDate",
  "DssSnapTime",
  "Operations",
];
export const SPOT_ENDOFDAY_COLUMNS = [
  "Ric",
  "MidPrice",
  "TradeDate",
  "CreatedOn",
  "Operations",
];
export const BAM_INTRADAY_COLUMNS = [
  "Ric",
  "Rate",
  "ValueDate",
  "TradeDate",
  "DssSnapTime",
  "Operations",
];
export const BAM_ENDOFDAY_COLUMNS = [
  "Ric",
  "Rate",
  "TradeDate",
  "CreatedOn",
  "Operations",
];
export const FORWARD_INTRADAY_COLUMNS = [
  "Ric",
  "MidPrice",
  "TradeDate",
  "ValueDate",
  "MaturityDate",
  "DssSnapTime",
  "Operations",
];
export const FORWARD_ENDOFDAY_COLUMNS = [
  "Ric",
  "MidPrice",
  "TradeDate",
  "ValueDate",
  "MaturityDate",
  "CreatedOn",
  "Operations",
];
@Component({
  selector: "app-forex",
  templateUrl: "./forex.component.html",
  styleUrls: ["./forex.component.scss"],
})
export class ForexComponent extends BasicCRUDComponent {
  selectedForex: number;
  rics: Forex[] = [];
  internalForexType = InternalForexType;

  //search
  criteria: CurveSearchCriteria;

  snapTimeValues = SNAP_TIME_VALUES;
  snapInterval = false;

  constructor(
    private _route: ActivatedRoute,
    private _forexService: ForexConfigurationService,
    private _rateService: RateService,
    private _rateExportService: RateExportService,
    private _sss: SidebarStateService,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private titleService: Title
  ) {
    super(dialog, _sss, titleService, snackBarNotification, _route);
    this.title = "Forex";
    //this.displayedColumns = this.columns = SPOT_INTRADAY_COLUMNS;
    this.criteria = new CurveSearchCriteria();
    this.expanded = true;
  }

  ngOnInit() {
    super.ngOnInit();
    this._route.params.subscribe((res) => {
      this.selectedForex = +res.type;
      this.title = InternalForexTypeMap.get(this.selectedForex);
      this.initSearchCriteria();
      this.toggleDisplayedColumns();
      this.listData.data = [];
      this.fillLists();
    });
  }

  initSearchCriteria() {
    //Default values
    this.criteria.InstrumentTemplate = "IntraDay";
  }

  fillLists() {
    //depth issues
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
            this.rics = this.rics.filter((x) => x.IsActive);
            this.groupByCurrency();
          }
          this.criteria.ChainRic = [this.rics[0].Ric];
          this.initSearchCriteria();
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
    this.isLoadingResults = true;
    this.criteria.pageNo = this.pageIndex();
    if (event != null) {
      this.criteria.pageSize = event.pageSize;
    } else {
      this.criteria.pageSize = DEFAULT_PAGE_SIZE;
    }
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

  forwards = [];
  selectedRics = [];
  groupByCurrency() {
    const groups = this.rics.reduce((groups, curr) => {
      const grp = curr.Currency.ShortName + " / " + curr.CurrencyDest.ShortName;
      //const grp = curr.Description.substr(0,3) + " / " + curr.Description.substr(4,3);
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
    this.forwards = Object.keys(groups).map((group) => {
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
  }

  Export() {
    this.downloadLoading = true;
    this.criteria.toggleCriteria(!this.snapInterval);
    const fieldsList =
      this.criteria.InstrumentTemplate == "IntraDay"
        ? this.groupLabels("IntraDay", "Forex")
        : this.groupLabels("EndOfDay", "Forex");
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: `Export ${InternalForexTypeMap.get(this.selectedForex)}`,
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
        element: element,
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
