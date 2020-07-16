import { Component, OnInit, ViewChild } from "@angular/core";
import { CurveSearchCriteria } from "../rates/models/search/curve-criteria.model";
import { SNAP_TIME_VALUES } from "../rates/rates.component";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog
} from "@angular/material";
import { IntraDay } from "../common/models/intraday.model";
import { EndOfDay } from "../common/models/endofday.model";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { ExportType } from "cdk-table-exporter";
import { ActivatedRoute } from "@angular/router";
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import {
  InternalForexTypeMap,
  InternalForexType
} from "../common/enums.enum";
import { Equity } from "../configuration/models/equity/equity.model";
import { RateService } from "../rates/services/rate.service";
import { Forex } from '../configuration/models/forex/forex.model';
import { ForexConfigurationService } from '../configuration/services/forex/forex-configuration.service';
import { DetailsComponent } from '../rates/dialogs/details/details.component';

export const SPOT_INTRADAY_COLUMNS = [
  "Ric",
  "MidPrice",
  "ValueDate",
  "TradeDate",
  "DssSnapTime",
  "Operations"
];
export const SPOT_ENDOFDAY_COLUMNS = [
  "Ric",
  "MidPrice",
  "TradeDate",
  "CreatedOn",
  "Operations"
];
export const BAM_INTRADAY_COLUMNS = [
  "Ric",
  "Rate",
  "ValueDate",
  "TradeDate",
  "DssSnapTime",
  "Operations"
];
export const BAM_ENDOFDAY_COLUMNS = [
  "Ric",
  "Rate",
  "TradeDate",
  "CreatedOn",
  "Operations"
];

@Component({
  selector: "app-forex",
  templateUrl: "./forex.component.html",
  styleUrls: ["./forex.component.scss"]
})
export class ForexComponent implements OnInit {
  selectedForex: number;
  rics: Forex[] = [];

  //search
  criteria: CurveSearchCriteria;

  snapTimeValues = SNAP_TIME_VALUES;
  snapInterval = false;

  title = "";
  /**
   * Mat Table DataSource
   */
  listData: MatTableDataSource<IntraDay | EndOfDay>;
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
  displayedColumns: string[] = SPOT_INTRADAY_COLUMNS;

  expanded = true;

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
    private _forexService: ForexConfigurationService,
    private _rateService: RateService,
    private _sss: SidebarStateService,
    private dialog : MatDialog
  ) {}

  ngOnInit() {
    this.criteria = new CurveSearchCriteria();
    this._sss.setIsNavDisabled(false);
    this._route.params.subscribe(res => {
      this.selectedForex = +res.type;
      this.title =
        "Forex - " + InternalForexTypeMap.get(this.selectedForex);
      this.listData = new MatTableDataSource([]);
      this.fillLists();
    });
  }

  initSearchCriteria() {
    //Default values
    this.criteria.InstrumentTemplate = "IntraDay";
    this.criteria.ChainRic = this.rics[0].Ric
  }

  fillLists() {
    //depth issues
    this._forexService.GetAll().subscribe(res => {
      this.rics = res.filter(
        x =>  x.Type == InternalForexTypeMap.get(this.selectedForex)
      );
       if(this.selectedForex == InternalForexType.Forward)
         this.rics = this.rics.filter(x => x.IsActive)
      this.initSearchCriteria();
    });
  }

  getCurves(event?: PageEvent) {
    this.displayedColumns =
      this.selectedForex == InternalForexType.Spot
        ? this.criteria.InstrumentTemplate == "IntraDay"
          ? SPOT_INTRADAY_COLUMNS
          : SPOT_ENDOFDAY_COLUMNS
        : this.criteria.InstrumentTemplate == "IntraDay"
        ? BAM_INTRADAY_COLUMNS
        : BAM_ENDOFDAY_COLUMNS;
    this._rateService.GetFixingsCurves(this.criteria).subscribe(
      response => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource(
          response.sort((i1, i2) => (i1.ID > i2.ID ? 1 : -1))
        );
        this.isLoadingResults = false;
      },
      err => {
        this.listData = new MatTableDataSource([]);
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: IntraDay | EndOfDay) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element,
        instrumentTemplate: this.criteria.InstrumentTemplate,
        moroccanCurve: false
      },
      width: "40%",
      height : "70%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getCurves();
      }
    });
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
