import { Component } from "@angular/core";
import { Equity } from "./models/equity.model";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { EquityService } from "./services/equity.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DetailsComponent } from "./dialogs/details/details.component";
import { equityCriteria } from "./models/equityCriteria.model";
import {
  Currency,
  DealType,
  DealStatus,
  Folder,
  User,
  CounterParty,
} from "../common/basic.model";
import {
  CurrenciesService,
  DealTypeService,
  DealStatusService,
  FolderService,
  CounterPartyService,
  UserService,
} from "../common/basic.service";
import { FormControl } from "@angular/forms";
import { Observable, of } from "rxjs";
import { startWith, map, takeUntil } from "rxjs/operators";
import { MatDialog } from "@angular/material/dialog";
import { PageEvent } from "@angular/material/paginator";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { Title } from "@angular/platform-browser";
import {
  ExportDialogComponent,
  FIELDSNAMELIST_SUFFIX,
} from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { ActivatedRoute } from "@angular/router";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { MatSnackBar } from "@angular/material/snack-bar";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { NOTIFICATION_EDITED_ELEMENT } from "src/app/core/ui/helpers/notification-messages";
@Component({
  selector: "app-equity",
  templateUrl: "./equity.component.html",
  styleUrls: ["./equity.component.scss"],
})
export class EquityComponent extends PswCRUDComponent {
  searchFolderControl = new FormControl("");
  filteredFolders: Observable<Folder[]>;

  searchUserControl = new FormControl("");
  filteredUsers: Observable<User[]>;

  searchCounterpartyControl = new FormControl("");
  filteredCounterparties: Observable<CounterParty[]>;

  advancedSearch = true;
  KplusId: Number;
  searchCriteria: equityCriteria;
  currencies: Currency[] = [];
  dealtypes: DealType[] = [];
  dealstatus: DealStatus[] = [];
  folders: Folder[] = [];
  users: User[] = [];
  counterParties: CounterParty[] = [];

  /**
   *  Equity Component Constructor
   * @param _equityService
   * @param titleService
   * @param dialog
   * @param snackBarNotification
   */
  constructor(
    private _equityService: EquityService,
    private _currencyService: CurrenciesService,
    private _dealTypeService: DealTypeService,
    private _dealStatusService: DealStatusService,
    private _folderService: FolderService,
    private _counterPartyService: CounterPartyService,
    private _userService: UserService,
    private _sss: SidebarStateService,
    private dialog: MatDialog,
    private titleService: Title,
    private snackBarNotification: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Equities";
    this.displayedColumns = this.columns = [
      "EquityDealKPLUSID",
      "EquityISIN",
      "Quantity",
      "Price",
      "SettlementDate",
      "TradeDate",
      "Operations",
    ];
    this.searchCriteria = new equityCriteria();
    this.expanded = true;
    this.SEARCH_CONTRAINT = () => {
      if (this.advancedSearch) {
        return (
          this.searchCriteria.Isin != null ||
          this.searchCriteria.Currency != null ||
          this.searchCriteria.DealType != null ||
          this.searchCriteria.DealStatus != null ||
          this.searchCriteria.Folder != null ||
          this.searchCriteria.User != null ||
          this.searchCriteria.Cpty != null ||
          this.searchCriteria.TradeDateStart != null ||
          this.searchCriteria.SettlementDateStart != null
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

  resetFolders() {
    this.searchFolderControl.patchValue("");
  }

  resetUsers() {
    this.searchUserControl.patchValue("");
  }

  resetCounterparties() {
    this.searchCounterpartyControl.patchValue("");
  }

  fillSearchLists() {
    this._currencyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.currencies = res));
    this._dealTypeService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.dealtypes = res));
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
    this._counterPartyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.counterParties = res;
        this.filteredCounterparties = of(this.counterParties);
        this.filteredCounterparties =
          this.searchCounterpartyControl.valueChanges.pipe(
            startWith(""),
            map((value) => this._filterCounterparties(value))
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
    } else {
      this.pageSize = DEFAULT_PAGE_SIZE;
    }
    this._equityService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._equityService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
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

  private _filterCounterparties(value: string): CounterParty[] {
    const filterValue = value.toLowerCase();
    return this.counterParties.filter((x) =>
      x.Name.toLowerCase().includes(filterValue)
    );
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
    criteria.SettlementDateStart = SHORTDATE(criteria.SettlementDateStart);
    criteria.SettlementDateEnd = SHORTDATE(
      criteria.SettlementDateEnd || criteria.SettlementDateStart
    );
    if (this.advancedSearch) {
      this._equityService
        .Search(criteria)
        .pipe(takeUntil(this._destroyed$))
        .subscribe(
          (res) => {
            this.isEmptyResults = false;
            this.listData.data = res.body;
            this.listData.sort = this.sort;
            this.isLoadingResults = false;
            this.updateLength(res.headers, this._equityService);
          },
          (err) => {
            this.listData.data = [];
            this.isEmptyResults = true;
            this.isLoadingResults = false;
          }
        );
    } else {
      this._equityService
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

  /**
   * Details Dialog
   * @param element
   */
  Details(element: Equity) {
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

  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export Equity Deals",
        project: "deals",
        FieldGroups: [
          {
            Label: "Equity Deals",
            GroupName: FIELDSNAMELIST_SUFFIX,
            SubGroups: [{Label : "EquityDeal"}],
          },
        ],
      },
      width: "70%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.downloadLoading = true;
        const model = Object.assign({}, this.transformCriteria(), ...result);
        this._equityService.Download(model, "Equities.xlsx").subscribe(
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
      EquityDealKPLUSID: this.KplusId != null ? [this.KplusId] : null,
      EquityISIN:
        this.searchCriteria.Isin != null ? [this.searchCriteria.Isin] : null,
      CptyId:
        this.searchCriteria.Cpty != null
          ? [
              this.counterParties.filter(
                (x) => x.ShortName == this.searchCriteria.Cpty
              )[0].ID,
            ]
          : null,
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
      DealTypeId:
        this.searchCriteria.DealType != null
          ? [
              this.dealtypes.filter(
                (x) => x.ShortName == this.searchCriteria.DealType
              )[0].ID,
            ]
          : null,
      ValueDateStart: SHORTDATE(this.searchCriteria.SettlementDateStart),
      ValueDateEnd: SHORTDATE(
        this.searchCriteria.SettlementDateEnd ||
          this.searchCriteria.SettlementDateStart
      ),
      TradeDateStart: SHORTDATE(this.searchCriteria.TradeDateStart),
      TradeDateEnd: SHORTDATE(
        this.searchCriteria.TradeDateEnd || this.searchCriteria.TradeDateStart
      ),
    };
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
  Delete(element: Equity) {}

  /**
   * Add Dialog
   */
  Add() {}
}
