import { Component, OnInit, ViewChild } from "@angular/core";
import { FxForward } from "./models/fxforward.model";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { FxForwardService } from "./services/fxforward.service";
import { DetailsComponent } from "./dialogs/details/details.component";
import { fxforwardCriteria } from "./models/fxforwardCriteria.model";
import {
  Currency,
  DealStatus,
  Folder,
  User,
  CounterParty,
} from "../common/basic.model";
import {
  CurrenciesService,
  DealStatusService,
  FolderService,
  CounterPartyService,
  UserService,
} from "../common/basic.service";
import { FormControl } from "@angular/forms";
import { Observable, of } from "rxjs";
import { startWith, map, takeUntil } from "rxjs/operators";
import { Title } from "@angular/platform-browser";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import {
  ExportDialogComponent,
  FIELDSNAMELIST_SUFFIX,
} from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { ActivatedRoute } from "@angular/router";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { MatDialog } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { PageEvent } from "@angular/material/paginator";
import { EditComponent } from "./dialogs/edit/edit.component";
import { NOTIFICATION_EDITED_ELEMENT } from "src/app/core/ui/helpers/notification-messages";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";

@Component({
  selector: "app-fxforwards",
  templateUrl: "./fxforwards.component.html",
  styleUrls: ["./fxforwards.component.scss"],
})
export class FxforwardsComponent extends PswCRUDComponent {
  searchFolderControl = new FormControl("");
  filteredFolders: Observable<Folder[]>;

  searchUserControl = new FormControl("");
  filteredUsers: Observable<User[]>;

  searchCounterpartyControl = new FormControl("");
  filteredCounterparties: Observable<CounterParty[]>;

  advancedSearch = true;
  KplusId: Number;
  searchCriteria: fxforwardCriteria;
  currencies: Currency[] = [];
  dealstatus: DealStatus[] = [];
  folders: Folder[] = [];
  users: User[] = [];
  counterParties: CounterParty[] = [];

  /**
   *  Equity Component Constructor
   * @param _fxforwardService
   * @param titleService
   * @param dialog
   * @param snackBarNotification
   */
  constructor(
    private _fxforwardService: FxForwardService,
    private _currencyService: CurrenciesService,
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
    this.title = "FxForwards";
    this.displayedColumns = this.columns = [
      "ForwardDealKPLUSID",
      "SpotRate",
      "AmountCcy1",
      "ValueDate",
      "TradeDate",
      "Operations",
    ];
    this.searchCriteria = new fxforwardCriteria();
    this.expanded = true;
    this.SEARCH_CONTRAINT = () => {
      if (this.advancedSearch) {
        return (
          this.searchCriteria.CurrencyOne != null ||
          this.searchCriteria.CurrencyTwo != null ||
          this.searchCriteria.DealStatus != null ||
          this.searchCriteria.Folder != null ||
          this.searchCriteria.User != null ||
          this.searchCriteria.CounterParty != null ||
          this.searchCriteria.TradeDateStart != null ||
          this.searchCriteria.ValueDateStart != null ||
          this.searchCriteria.MaturityDateStart != null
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
    this._fxforwardService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._fxforwardService);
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
    criteria.MaturityDateStart = SHORTDATE(criteria.MaturityDateStart);
    criteria.MaturityDateEnd = SHORTDATE(
      criteria.MaturityDateEnd || criteria.MaturityDateStart
    );
    if (this.advancedSearch) {
      this._fxforwardService
        .Search(criteria)
        .pipe(takeUntil(this._destroyed$))
        .subscribe(
          (res) => {
            this.isEmptyResults = false;
            this.listData.data = res.body;
            this.listData.sort = this.sort;
            this.isLoadingResults = false;
            this.updateLength(res.headers, this._fxforwardService);
          },
          (err) => {
            this.listData.data = [];
            this.isEmptyResults = true;
            this.isLoadingResults = false;
          }
        );
    } else {
      this._fxforwardService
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
  Details(element: FxForward) {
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
        Title: "Export FXForward Deals",
        project: "deals",
        FieldGroups: [
          {
            Label: "FxForward Deals",
            GroupName: FIELDSNAMELIST_SUFFIX,
            SubGroups: [{Label : "FXForward"}],
          },
        ],
      },
      width: "70%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.downloadLoading = true;
        const model = Object.assign({}, this.transformCriteria(), ...result);
        this._fxforwardService.Download(model, "FxForwards.xlsx").subscribe(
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
      ForwardDealKPLUSID: this.KplusId != null ? [this.KplusId] : null,
      CptyId:
        this.searchCriteria.CounterParty != null
          ? [
              this.counterParties.filter(
                (x) => x.ShortName == this.searchCriteria.CounterParty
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
      CurrencyId1:
        this.searchCriteria.CurrencyOne != null
          ? [
              this.currencies.filter(
                (x) => x.ShortName == this.searchCriteria.CurrencyOne
              )[0].ID,
            ]
          : null,
      CurrencyId2:
        this.searchCriteria.CurrencyTwo != null
          ? [
              this.currencies.filter(
                (x) => x.ShortName == this.searchCriteria.CurrencyTwo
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
      MaturityDateStart: SHORTDATE(this.searchCriteria.MaturityDateStart),
      MaturityDateEnd: SHORTDATE(
        this.searchCriteria.MaturityDateEnd ||
          this.searchCriteria.MaturityDateStart
      ),
    };
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: FxForward) {}

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: FxForward) {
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
  Delete(element: FxForward) {}

  /**
   * Add Dialog
   */
  Add() {}
}
