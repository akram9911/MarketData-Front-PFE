import { Component, OnInit, ViewChild } from "@angular/core";
import * as Titles from "../../../../../src/app/core/common/strings";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog,
  MatSnackBar
} from "@angular/material";
import { Equity } from "./models/equity.model";
import { ExportType } from "mat-table-exporter";
import { EquityService } from "./services/equity.service";
import { Title } from "@angular/platform-browser";
import { HttpHeaders } from "@angular/common/http";
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { EquitySearchCriteria } from "./models/search/equity-search-criteria.model";
import {
  EquityClassesService,
  CurrenciesService,
  SectorsService,
  EquityTypesService,
  StockExchangeService
} from "../basic/services/basic.service";
import {
  EntityService,
  IssuerService
} from "../entities/services/entity.service";
import {
  Currency,
  EquityClass,
  EquityType,
  Issuer,
  Sector,
  StockExchange
} from "../common/models/common-models.model";
import { AddComponent } from "./dialogs/add/add.component";
import { DetailsComponent } from "./dialogs/details/details.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { FormControl } from "@angular/forms";
import { Observable, of } from "rxjs";
import { startWith, map } from "rxjs/operators";
import { SORTSTRING } from 'src/app/core/common/helpers/helpers';

@Component({
  selector: "app-actions",
  templateUrl: "./actions.component.html",
  styleUrls: ["./actions.component.scss"]
})
export class ActionsComponent implements OnInit {
  title = Titles.EquitiesTitle;
  /**
   * Mat Table DataSource
   */
  listData: MatTableDataSource<Equity>;
  /**
   * Spinner running boolean flag
   */
  isLoadingResults: boolean = true;
  /**
   * Empty data boolean flag
   */
  isEmptyResults: boolean = false;
  /**
   * Displayed columns in the MAT Table
   */
  displayedColumns: string[] = [
    "ISIN",
    "Currency",
    "Ticker",
    "Name",
    "Issuer",
    "ActionType",
    "IntroductionDate",
    "Operations"
  ];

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

  expanded: boolean = false;
  /**
   * Exporter Enum --PROD ISSUE
   */
  exportTypes = ExportType;

  searchCriteria: EquitySearchCriteria;

  //Lists
  currencies: Currency[] = [];
  equityClasses: EquityClass[] = [];
  equityTypes: EquityType[] = [];
  issuers: Issuer[] = [];
  sectors: Sector[] = [];
  stockExchanges: StockExchange[] = [];

  //AutoComplete props
  //Isin autocomplete form control
  searchIsinControl = new FormControl("");
  //filtered isins returned by api
  isins: string[];

  //Issuers form control
  searchIssuerControl = new FormControl("");
  filteredIssuers: Observable<Issuer[]>;

  /**
   *  Equity Component Constructor
   * @param _bondService
   * @param titleService
   * @param dialog
   * @param snackBarNotification
   */
  constructor(
    private _equityService: EquityService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    private _equityClassesService: EquityClassesService,
    private _currencyService: CurrenciesService,
    private _sectorService: SectorsService,
    private _equityTypeService: EquityTypesService,
    private _issuerService: IssuerService,
    private _stockEService: StockExchangeService
  ) {}

  ngOnInit() {
    this.searchCriteria = new EquitySearchCriteria();
    this.titleService.setTitle("CDG Capital - " + this.title);
    this.getPagedList(null);
    this.fillSearchLists();
    this._sss.setIsNavDisabled(false);
    this.searchIsinControl.valueChanges.subscribe(v => {
      this._equityService.AutoCompleteISIN(v).subscribe(res => {
        this.isins = res;
      });
    });
  }

  fillSearchLists() {
    this._equityClassesService.getAll().subscribe(res => {
      this.equityClasses = res;
    });
    this._equityService.AutoCompleteISIN("").subscribe(res => {
      this.isins = res;
    });

    this._currencyService.getAll().subscribe(res => {
      this.currencies = res;
    });

    this._equityTypeService.getAll().subscribe(res => {
      this.equityTypes = res;
    });
    this._sectorService.getAll().subscribe(res => {
      this.sectors = res.sort(SORTSTRING)
    });
    this._issuerService.GetAll().subscribe(res => {
      this.issuers = res.sort(SORTSTRING);
      this.filteredIssuers = this.searchIssuerControl.valueChanges.pipe(
        startWith(""),
        map(value => this._filterIssuers(value))
      );
    });
    this._stockEService.getAll().subscribe(res => {
      this.stockExchanges = res.sort(SORTSTRING);
    });
  }

  /**
   * Get paginated result set of BAM Curve.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._equityService.GetPagedList(this.pageIndex(), this.pageSize).subscribe(
      response => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource(response.body);
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.updateLength(response.headers);
      },
      err => {
        this.listData = new MatTableDataSource([]);
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
    return event;
  }

  /**
   * update the count of the total list (for pagination usage)
   * @param headers
   */
  private updateLength(headers: HttpHeaders) {
    if (headers.has("X-Total-Count-Found")) {
      this.length = Number(headers.get("X-Total-Count-Found"));
    } else {
      this._equityService.Count().subscribe(data => {
        this.length = data;
      });
    }
  }

  /**
   * Update the pagination current index
   */
  private pageIndex(): number {
    if (this.paginator.pageIndex != null) {
      return this.paginator.pageIndex + 1;
    }
    return 1;
  }

  applySearchCriteria() {
    this.searchCriteria.Equity.IssuerID = this.searchIssuerControl.value.ID;
    this.searchCriteria.Equity.Isin = this.searchIsinControl.value;
    this._equityService.Search(this.searchCriteria, 1, 10).subscribe(res => {
      this.isEmptyResults = false;
      this.listData = new MatTableDataSource(res);
      this.listData.sort = this.sort;
      this.isLoadingResults = false;
      this.length = res.length;
    });
  }

  private _filterIssuers(value: string): Issuer[] {
    console.log(value)
    const filterValue = value.toString().toLowerCase();
    return this.issuers.filter(x =>
      x.ShortName.toLowerCase().includes(filterValue)
    );
  }
  resetIssuers() {
    this.searchIssuerControl.patchValue("");
  }
  displayFn(e: Issuer): string | undefined {
    return e.ShortName;
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: Equity) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element
      },
      width: "80%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: Equity) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: element,
      width: "80%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: Equity) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: {
        element: element
      },
      width: "80%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: Equity) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
        element: element
      },
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  /**
   * Add Dialog
   */
  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      width: "80%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  /**
   * Show toast alert
   * @param message
   */
  showNotification(message) {
    this.snackBarNotification.open(message, "Ok", {
      duration: 3000
    });
  }
}
