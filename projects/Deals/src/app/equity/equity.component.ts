import { Component, OnInit ,ViewChild} from '@angular/core';
import { Equity } from './models/equity.model';
import { DEFAULT_PAGE_SIZE } from 'src/app/core/common/consts';
import { ExportType } from 'mat-table-exporter';
import { EquityService } from './services/equity.service';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { HttpHeaders } from '@angular/common/http';
import { DetailsComponent } from './dialogs/details/details.component';
import { equityCriteria } from './models/equityCriteria.model';
import { Currency, DealType, DealStatus, Folder, User, CounterParty } from '../common/basic.model';
import { CurrenciesService, DealTypeService, DealStatusService, FolderService, CounterPartyService, UserService } from '../common/basic.service';
import { FormControl } from "@angular/forms";
import { Observable, of } from "rxjs";
import { startWith, map } from "rxjs/operators";
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
@Component({
  selector: 'app-equity',
  templateUrl: './equity.component.html',
  styleUrls: ['./equity.component.scss']
})
export class EquityComponent implements OnInit {

  title = "Equities";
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
    "EquityDealKPLUSID",
    "EquityISIN",
    "Quantity",
    "Price",
    "SettlementDate",
    "TradeDate",
    "Operations"
  ];


  searchFolderControl = new FormControl("");
  filteredFolders: Observable<Folder[]>;

  searchUserControl = new FormControl("");
  filteredUsers: Observable<User[]>;

  searchCounterpartyControl = new FormControl("");
  filteredCounterparties: Observable<CounterParty[]>;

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

  advancedSearch = true;
  KplusId: Number;
  searchCriteria : equityCriteria;
  currencies : Currency[] = [];
  dealtypes : DealType[] = [];
  dealstatus : DealStatus[] = [];
  folders : Folder[] = [];
  users : User[] = [];
  counterParties : CounterParty[] = [];

  expanded: boolean = true;
  /**
   * Exporter Enum --PROD ISSUE
   */
  exportTypes = ExportType

 /**
  *  Equity Component Constructor
  * @param _equityService
  * @param titleService
  * @param dialog
  * @param snackBarNotification
  */
  constructor(
    private _equityService: EquityService,
    private _currencyService : CurrenciesService,
    private _dealTypeService : DealTypeService,
    private _dealStatusService : DealStatusService,
    private _folderService : FolderService,
    private _counterPartyService : CounterPartyService,
    private _userService : UserService,
    private _sss : SidebarStateService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.getPagedList(null);
    this._equityService.Count().subscribe(
      res =>
      {
        this.pageSizeOptions = this.pageSizeOptions.concat(res);
      }
     );
    this.searchCriteria = new equityCriteria();
    this.fillSearchLists();
    this._sss.setIsNavDisabled(false)
  }


  resetFolders(){
    this.searchFolderControl.patchValue('')
  }

  resetUsers()
  {
    this.searchUserControl.patchValue('')
  }

  resetCounterparties()
  {
    this.searchCounterpartyControl.patchValue('')
  }

  fillSearchLists(){
    this._currencyService.getAll().subscribe(res => this.currencies = res);
    this._dealTypeService.getAll().subscribe(res => this.dealtypes = res);
    this._dealStatusService.getAll().subscribe(res => this.dealstatus = res);
    this._folderService.getAll().subscribe(res => {
      this.folders = res;
      this.filteredFolders = of(this.folders);
      this.filteredFolders = this.searchFolderControl.valueChanges.pipe(
        startWith(""),
        map(value => this._filterFolder(value))
      );
    });
    this._userService.getAll().subscribe(res => {
      this.users = res;
      this.filteredUsers = of(this.users);
      this.filteredUsers = this.searchUserControl.valueChanges.pipe(
        startWith(""),
        map(value => this._filterUser(value))
      );
    });
    this._counterPartyService
      .getAll()
      .subscribe(res => {
        this.counterParties = res;
        this.filteredCounterparties = of(this.counterParties);
        this.filteredCounterparties = this.searchCounterpartyControl.valueChanges.pipe(
          startWith(""),
          map(value => this._filterCounterparties(value))
      );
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
    this._equityService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .subscribe(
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
  private _filterFolder(value: string): Folder[] {
    const filterValue = value.toLowerCase();
    return this.folders.filter(x =>
      x.ShortName.toLowerCase().includes(filterValue)
    );
  }

  private _filterUser(value: string): User[] {
    const filterValue = value.toLowerCase();
    return this.users.filter(x =>
      x.Name.toLowerCase().includes(filterValue)
    );
  }

  private _filterCounterparties(value: string): CounterParty[] {
    const filterValue = value.toLowerCase();
    return this.counterParties.filter(x =>
      x.Name.toLowerCase().includes(filterValue)
    );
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


  applySearchCriteria(){
    this.isLoadingResults = true
    if (this.advancedSearch) {
    this._equityService.Search(this.searchCriteria).subscribe(res => {
      this.isEmptyResults = false;
          this.listData = new MatTableDataSource(res);
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.length = res.length
    },
    err => {
      this.listData = new MatTableDataSource([]);
          this.isEmptyResults = true;
          this.isLoadingResults = false;
    })
  }else
  {
    this._equityService.GetByKplusId(this.KplusId).subscribe(res => {
      this.isEmptyResults = false;
      this.listData = new MatTableDataSource([]);
      this.listData.data.push(res);
      this.listData.sort = this.sort;
      this.isLoadingResults = false;
      this.length = 1;
    },
      err => {
        this.listData = new MatTableDataSource([]);
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      })
  }
  }


  /**
   * Details Dialog
   * @param element
   */
  Details(element: Equity) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element,
      },
      width: "40%",
      height : "80%"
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

  }

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: Equity) {

  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: Equity) {

  }

  /**
   * Add Dialog
   */
  Add() {
  }

}
