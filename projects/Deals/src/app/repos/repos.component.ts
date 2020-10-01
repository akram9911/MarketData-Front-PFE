import { Component, OnInit, ViewChild} from '@angular/core';
import { RepoDeal } from './models/repo.model';
import { DEFAULT_PAGE_SIZE } from 'src/app/core/common/consts';
import { ExportType } from 'mat-table-exporter';
import { RepoService } from './services/repo.service';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { HttpHeaders } from '@angular/common/http';
import { DetailsComponent } from './dialogs/details/details.component';
import { repoCriteria } from './models/repoCriteria.model';
import { Currency, DealStatus, Folder, User } from '../common/basic.model';
import { CurrenciesService, DealStatusService, FolderService, UserService } from '../common/basic.service';
import { FormControl } from "@angular/forms";
import { Observable, of } from "rxjs";
import { startWith, map } from "rxjs/operators";
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-repos',
  templateUrl: './repos.component.html',
  styleUrls: ['./repos.component.scss']
})
export class ReposComponent implements OnInit {

  title = "Repos";
  /**
   * Mat Table DataSource
   */
  listData: MatTableDataSource<RepoDeal>;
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
    "RepoDealKPLUSId",
    "BondISIN",
    "TradeDate",
    "ValueDate",
    "Operations"
  ];

  searchFolderControl = new FormControl("");
  filteredFolders: Observable<Folder[]>;

  searchUserControl = new FormControl("");
  filteredUsers: Observable<User[]>;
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
  searchCriteria: repoCriteria;
  KplusId: Number;
  currencies: Currency[] = [];
  dealstatus: DealStatus[] = [];
  folders: Folder[] = [];
  users: User[] = [];

  expanded: boolean = true;
  /**
   * Exporter Enum --PROD ISSUE
   */
  exportTypes = ExportType

 /**
  *  Repo Component Constructor
  * @param _repoService
  * @param titleService
  * @param dialog
  * @param snackBarNotification
  */
  constructor(
    private _repoService: RepoService,
    private _currencyService: CurrenciesService,
    private _dealStatusService: DealStatusService,
    private _folderService: FolderService,
    private _userService: UserService,
    private _sss : SidebarStateService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.getPagedList(null);
    this._repoService.Count().subscribe(
      res =>
      {
        this.pageSizeOptions = this.pageSizeOptions.concat(res);
      }
     );
    this.searchCriteria = new repoCriteria();
    this.fillSearchLists();
    this._sss.setIsNavDisabled(false)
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


  resetFolders(){
    this.searchFolderControl.patchValue('')
  }

  resetUsers()
  {
    this.searchUserControl.patchValue('')
  }
  fillSearchLists() {
    this._currencyService.getAll().subscribe(res => this.currencies = res);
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
  }
   /**
   * Get paginated result set of Repo Deals.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._repoService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .subscribe(
        response => {
          console.log(response)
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
      this._repoService.Count().subscribe(data => {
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
    this.isLoadingResults = true
    if (this.advancedSearch) {
      this._repoService.Search(this.searchCriteria).subscribe(res => {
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
    }
    else{
      this._repoService.GetByKplusId(this.KplusId).subscribe(res => {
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
  Details(element: RepoDeal) {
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
  Audit(element: RepoDeal) {

  }

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: RepoDeal) {

  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: RepoDeal) {

  }

  /**
   * Add Dialog
   */
  Add() {
  }
}
