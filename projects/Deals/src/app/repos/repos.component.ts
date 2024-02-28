import { Component, OnInit, ViewChild } from "@angular/core";
import { RepoDeal } from "./models/repo.model";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { RepoService } from "./services/repo.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DetailsComponent } from "./dialogs/details/details.component";
import { repoCriteria } from "./models/repoCriteria.model";
import { Currency, DealStatus, Folder, User } from "../common/basic.model";
import {
  CurrenciesService,
  DealStatusService,
  FolderService,
  UserService,
} from "../common/basic.service";
import { UntypedFormControl } from "@angular/forms";
import { Observable, of } from "rxjs";
import { startWith, map, takeUntil } from "rxjs/operators";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { Title } from "@angular/platform-browser";
import {
  ExportDialogComponent,
  FIELDSNAMELIST_SUFFIX,
} from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { ActivatedRoute } from "@angular/router";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { NOTIFICATION_EDITED_ELEMENT } from "src/app/core/ui/helpers/notification-messages";

@Component({
  selector: "app-repos",
  templateUrl: "./repos.component.html",
  styleUrls: ["./repos.component.scss"],
})
export class ReposComponent extends PswCRUDComponent {
  searchFolderControl = new UntypedFormControl("");
  filteredFolders: Observable<Folder[]>;

  searchUserControl = new UntypedFormControl("");
  filteredUsers: Observable<User[]>;

  advancedSearch = true;
  searchCriteria: repoCriteria;
  KplusId: Number;
  currencies: Currency[] = [];
  dealstatus: DealStatus[] = [];
  folders: Folder[] = [];
  users: User[] = [];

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
    private _sss: SidebarStateService,
    private dialog: MatDialog,
    private titleService: Title,
    private snackBarNotification: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Repos";
    this.displayedColumns = this.columns = [
      "RepoDealKPLUSId",
      "BondISIN",
      "TradeDate",
      "ValueDate",
      "Operations",
    ];
    this.searchCriteria = new repoCriteria();
    this.expanded = true;
    this.SEARCH_CONTRAINT = () => {
      if (this.advancedSearch) {
        return (
          this.searchCriteria.Currency != null ||
          this.searchCriteria.DealStatus != null ||
          this.searchCriteria.Folder != null ||
          this.searchCriteria.User != null ||
          this.searchCriteria.TradeDateStart != null ||
          this.searchCriteria.ValueDateStart != null
        );
      } else {
        return this.KplusId != null;
      }
    };
  }

  ngOnInit() {
    super.ngOnInit();
    this.getPagedList(null);
    this.fillSearchLists();
  }

  private _filterFolder(value: string): Folder[] {
    const filterValue = value.toLowerCase();
    return this.folders.filter((x) =>
      x.ShortName.toLowerCase().includes(filterValue)
    );
  }

  private _filterUser(value: string): User[] {
    const filterValue = value.toLowerCase();
    return this.users.filter((x) => x.Name.toLowerCase().includes(filterValue));
  }

  resetFolders() {
    this.searchFolderControl.patchValue("");
  }

  resetUsers() {
    this.searchUserControl.patchValue("");
  }
  fillSearchLists() {
    this._currencyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.currencies = res));
    this._dealStatusService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.dealstatus = res));
    this._folderService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.folders = res;
        this.filteredFolders = of(this.folders);
        this.filteredFolders = this.searchFolderControl.valueChanges.pipe(
          startWith(""),
          map((value) => this._filterFolder(value))
        );
      });
    this._userService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.users = res;
        this.filteredUsers = of(this.users);
        this.filteredUsers = this.searchUserControl.valueChanges.pipe(
          startWith(""),
          map((value) => this._filterUser(value))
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
    } else {
      this.pageSize = DEFAULT_PAGE_SIZE;
    }
    this._repoService.GetPagedList(this.pageIndex(), this.pageSize).subscribe(
      (response) => {
        this.isEmptyResults = false;
        this.listData.data = response.body;
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.updateLength(response.headers, this._repoService);
      },
      (err) => {
        this.listData.data = [];
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
    return event;
  }

  applySearchCriteria(event?: PageEvent) {
    super.applySearchCriteria(event);
    const criteria = { ...this.searchCriteria };
    criteria.PageNumber = this.pageIndex();
    criteria.PageSize = this.pageSize;
    criteria.TradeDateStart = SHORTDATE(criteria.TradeDateStart);
    criteria.TradeDateEnd = SHORTDATE(
      criteria.TradeDateEnd || criteria.TradeDateStart
    );
    criteria.ValueDateStart = SHORTDATE(criteria.ValueDateStart);
    criteria.ValueDateEnd = SHORTDATE(
      criteria.ValueDateEnd || criteria.ValueDateStart
    );
    if (this.advancedSearch) {
      this._repoService
        .Search(criteria)
        .pipe(takeUntil(this._destroyed$))
        .subscribe(
          (res) => {
            this.isEmptyResults = false;
            this.listData.data = res.body;
            this.listData.sort = this.sort;
            this.isLoadingResults = false;
            this.updateLength(res.headers, this._repoService);
          },
          (err) => {
            this.listData.data = [];
            this.isEmptyResults = true;
            this.isLoadingResults = false;
          }
        );
    } else {
      this._repoService
        .GetByKplusId(this.KplusId)
        .pipe(takeUntil(this._destroyed$))
        .subscribe(
          (res) => {
            this.isEmptyResults = false;
            this.listData.data = [];
            this.listData.data.push(res);
            this.listData.sort = this.sort;
            this.isLoadingResults = false;
            this.length = 1;
          },
          (err) => {
            this.listData.data = [];
            this.isEmptyResults = true;
            this.isLoadingResults = false;
          }
        );
    }
  }

  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export Repo Deals",
        project: "deals",
        FieldGroups: [
          {
            Label: "Repo Deals",
            GroupName: FIELDSNAMELIST_SUFFIX,
            SubGroups: [{ Label: "RepoDeal" }],
          },
        ],
      },
      width: "70%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.downloadLoading = true;
        const model = Object.assign({}, this.transformCriteria(), ...result);
        this._repoService.Download(model, "Repos.xlsx").subscribe(
          (response) => {
            this.downloadLoading = false;
          },
          (err) => {
            this.snackBarNotification.open(err.Message);
          }
        );
      }
    });
  }

  transformCriteria() {
    return {
      RepoDealKPLUSId: this.KplusId != null ? [this.KplusId] : null,
      Isin:
        this.searchCriteria.Isin != null ? [this.searchCriteria.Isin] : null,
      FolderId:
        this.searchCriteria.Folder != null
          ? [
              this.folders.filter(
                (x) => x.ShortName == this.searchCriteria.Folder
              )[0].ID,
            ]
          : null,
      UserId:
        this.searchCriteria.User != null
          ? [this.users.filter((x) => x.Name == this.searchCriteria.User)[0].ID]
          : null,
      CurrencyId:
        this.searchCriteria.Currency != null
          ? [
              this.currencies.filter(
                (x) => x.ShortName == this.searchCriteria.Currency
              )[0].ID,
            ]
          : null,
      DealStatusId:
        this.searchCriteria.DealStatus != null
          ? [
              this.dealstatus.filter(
                (x) => x.ShortName == this.searchCriteria.DealStatus
              )[0].ID,
            ]
          : null,
      ValueDateStart: SHORTDATE(this.searchCriteria.ValueDateStart),
      ValueDateEnd: SHORTDATE(
        this.searchCriteria.ValueDateEnd || this.searchCriteria.ValueDateStart
      ),
      TradeDateStart: SHORTDATE(this.searchCriteria.TradeDateStart),
      TradeDateEnd: SHORTDATE(
        this.searchCriteria.TradeDateEnd || this.searchCriteria.TradeDateStart
      ),
    };
  }

  selectItem(value, key) {
    this.searchCriteria[key] = value["ShortName"];
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: RepoDeal) {
    super.Dialog(
      {
        element,
      },
      DetailsComponent,
      (result) => {},
      "40%",
      "80%"
    );
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: RepoDeal) {}

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: RepoDeal) {
    super.Dialog(
      {
        element,
      },
      EditComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "70%",
      "80%"
    );
  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: RepoDeal) {}

  /**
   * Add Dialog
   */
  Add() {}
}
