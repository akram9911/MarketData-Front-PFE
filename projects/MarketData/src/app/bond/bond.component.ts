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
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { Equity } from "../configuration/models/equity/equity.model";
import { RateService } from "../rates/services/rate.service";
import { Bond } from '../configuration/models/bond/bond.model';
import { BondConfigurationService } from '../configuration/services/bond/bond-configuration.service';
import { DetailsComponent } from '../rates/dialogs/details/details.component';

export const BOND_INTRADAY_COLUMNS = [
  "Ric",
  "MidPrice",
  "TradeDate",
  "MaturityDate",
  "SnapTime",
  "Operations"
];
export const BOND_ENDOFDAY_COLUMNS = [
  "Ric",
  "ClosePrice",
  "TradeDate",
  "MaturityDate",
  "CreatedOn",
  "Operations"
];

@Component({
  selector: "app-bond",
  templateUrl: "./bond.component.html",
  styleUrls: ["./bond.component.scss"]
})
export class BondComponent implements OnInit {
  rics: Bond[] = [];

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
  displayedColumns: string[] = BOND_INTRADAY_COLUMNS;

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
    private _bondService: BondConfigurationService,
    private _rateService: RateService,
    private _sss: SidebarStateService,
    private dialog : MatDialog
  ) {}

  ngOnInit() {
    this.criteria = new CurveSearchCriteria();
    this._sss.setIsNavDisabled(false);
    this.title = "Bonds"
    this.listData = new MatTableDataSource([]);
    this.fillLists();
  }

  initSearchCriteria() {
    //Default values
    this.criteria.InstrumentTemplate = "IntraDay";
    this.criteria.ChainRic = this.rics[0].Ric
  }

  fillLists() {
    //depth issues
    this._bondService.GetAll().subscribe(res => {
      this.rics = res
      this.initSearchCriteria();
    });
  }

  getCurves(event?: PageEvent) {
    this.displayedColumns =
    this.criteria.InstrumentTemplate == "IntraDay"
          ? BOND_INTRADAY_COLUMNS
          : BOND_ENDOFDAY_COLUMNS;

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
