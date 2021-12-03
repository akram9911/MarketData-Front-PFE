import { Component, OnInit, ViewChild } from "@angular/core";
import { SwapDeal } from "./models/swap.model";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { SwapDealService } from "./services/swap.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DetailsComponent } from "./dialogs/details/details.component";
import { swapCriteria } from "./models/swapCriteria.model";
import { DealStatus, Folder, User, CounterParty } from "../common/basic.model";
import {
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
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { ActivatedRoute } from "@angular/router";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { MatDialog } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { PageEvent } from "@angular/material/paginator";
import { EditComponent } from "./dialogs/edit/edit.component";
import { NOTIFICATION_EDITED_ELEMENT } from "src/app/core/ui/helpers/notification-messages";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";

@Component({
  selector: "app-swaps",
  templateUrl: "./swaps.component.html",
  styleUrls: ["./swaps.component.scss"],
})
export class SwapsComponent extends PswCRUDComponent {
  searchFolderControl = new FormControl("");
  filteredFolders: Observable<Folder[]>;

  searchUserControl = new FormControl("");
  filteredUsers: Observable<User[]>;

  searchCounterpartyControl = new FormControl("");
  filteredCounterparties: Observable<CounterParty[]>;

  advancedSearch = true;
  KplusId: Number;
  searchCriteria: swapCriteria;
  dealstatus: DealStatus[] = [];
  folders: Folder[] = [];
  users: User[] = [];
  counterParties: CounterParty[] = [];

  /**
   *  Swap Component Constructor
   * @param _swapDealService
   * @param titleService
   * @param dialog
   * @param snackBarNotification
   */
  constructor(
    private _swapDealService: SwapDealService,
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
    this.title = "Swaps";
    this.displayedColumns = this.columns = [
      "KPLUSDealId",
      "TradeDate",
      "LiquidationDate",
      "Operations",
    ];
    this.searchCriteria = new swapCriteria();
    this.expanded = true;
    this.SEARCH_CONTRAINT = () => {
      if (this.advancedSearch) {
        return (
          this.searchCriteria.DealStatus != null ||
          this.searchCriteria.Folder != null ||
          this.searchCriteria.User != null ||
          this.searchCriteria.CounterParty != null ||
          this.searchCriteria.TradeDateStart != null ||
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
   * Get paginated result set of Swaps.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    } else {
      this.pageSize = DEFAULT_PAGE_SIZE;
    }
    this._swapDealService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._swapDealService);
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
    let criteria = { ...this.searchCriteria };
    criteria.PageNumber = this.pageIndex();
    criteria.PageSize = this.pageSize;
    criteria.TradeDateStart = SHORTDATE(criteria.TradeDateStart);
    criteria.TradeDateEnd = SHORTDATE(
      criteria.TradeDateEnd || criteria.TradeDateStart
    );
    criteria.MaturityDateStart = SHORTDATE(criteria.MaturityDateStart);
    criteria.MaturityDateEnd = SHORTDATE(
      criteria.MaturityDateEnd || criteria.MaturityDateStart
    );
    if (this.advancedSearch) {
      this._swapDealService
        .Search(criteria)
        .pipe(takeUntil(this._destroyed$))
        .subscribe(
          (res) => {
            this.isEmptyResults = false;
            this.listData.data = res.body;
            this.listData.sort = this.sort;
            this.isLoadingResults = false;
            this.updateLength(res.headers, this._swapDealService);
          },
          (err) => {
            this.listData.data = [];
            this.isEmptyResults = true;
            this.isLoadingResults = false;
          }
        );
    } else {
      this._swapDealService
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
  Details(element: SwapDeal) {
    super.Dialog(
      {
        element: element,
      },
      DetailsComponent,
      (result) => {},
      "90%",
      "70%"
    );
  }

  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export Swap Deals",
        FieldGroups: [
          {
            Label: "Swap Deals",
            GroupName: "SwapDealFieldsNameList",
            SubGroups: this.groupLabels("SwapDeal"),
          },
          {
            Label: "Swap Legs",
            GroupName: "SwapLegFieldsNameList",
            SubGroups: this.groupLabels("SwapLeg"),
          },
          {
            Label: "Swap Schedule",
            GroupName: "SwapScheduleFieldsNameList",
            SubGroups: this.groupLabels("SwapSchedule"),
          },
        ],
      },
      width: "70%",
      autoFocus: false,
      maxHeight: "90vh",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        let model = Object.assign({}, this.transformCriteria(), ...result);
        this.downloadLoading = true;
        this._swapDealService.Download(model, "Swaps.xlsx").subscribe(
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
      KPLUSDealId: this.KplusId != null ? [this.KplusId] : null,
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
      CounterPartyId:
        this.searchCriteria.CounterParty != null
          ? [
              this.counterParties.filter(
                (x) => x.ShortName == this.searchCriteria.CounterParty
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
      MaturityDateStart: SHORTDATE(this.searchCriteria.MaturityDateStart),
      MaturityDateEnd: SHORTDATE(
        this.searchCriteria.MaturityDateEnd ||
          this.searchCriteria.MaturityDateStart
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
  Audit(element: SwapDeal) {}

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: SwapDeal) {
    super.Dialog(
      {
        element: element,
      },
      EditComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "80%",
      "90%",
    );
  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: SwapDeal) {}

  /**
   * Add Dialog
   */
  Add() {}
}
