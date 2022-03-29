import { Component, OnInit } from "@angular/core";
import { FormControl } from "@angular/forms";
import { Title } from "@angular/platform-browser";
import * as moment from "moment";
import {
  CounterParty,
  Currency,
  DealStatus,
  DealType,
  Folder,
  User,
} from "projects/Deals/src/app/common/basic.model";
import {
  CounterPartyService,
  CurrenciesService,
  DealStatusService,
  DealTypeService,
  FolderService,
  UserService,
} from "projects/Deals/src/app/common/basic.service";
import { EquityService } from "projects/Deals/src/app/equity/services/equity.service";
import { Equity } from "projects/ReferentialData/src/app/actions/models/equity.model";
import { EquitySearchCriteria } from "projects/ReferentialData/src/app/actions/models/search/equity-search-criteria.model";
import { EquityService as EquityReferentialService } from "projects/ReferentialData/src/app/actions/services/equity.service";
import { Observable, of } from "rxjs";
import { map, startWith, takeUntil } from "rxjs/operators";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { EquityPnlCriteria } from "./models/equity-pnl.model";
import { PnlEquityService } from "./services/pnl-equity.service";

@Component({
  selector: "app-pnl-equity",
  templateUrl: "./pnl-equity.component.html",
  styleUrls: ["./pnl-equity.component.scss"],
})
export class PnlEquityComponent extends TerminateComponent implements OnInit {
  isLoading = false;
  expanded = true;
  errors;
  criteria: EquityPnlCriteria;
  results: any = [];
  positions: any = [];

  // search props
  currencies: Currency[] = [];
  dealtypes: DealType[] = [];
  dealstatus: DealStatus[] = [];
  folders: Folder[] = [];
  users: User[] = [];
  counterParties: CounterParty[] = [];

  searchFolderControl = new FormControl("");
  filteredFolders: Observable<Folder[]>;

  searchUserControl = new FormControl("");
  filteredUsers: Observable<User[]>;

  searchCounterpartyControl = new FormControl("");
  filteredCounterparties: Observable<CounterParty[]>;

  equities: Map<string, Equity>;
  noDataError = false

  constructor(
    private pnlEquityService: PnlEquityService,
    private equityService: EquityService,
    private equityRefService: EquityReferentialService,
    private _currencyService: CurrenciesService,
    private _dealTypeService: DealTypeService,
    private _dealStatusService: DealStatusService,
    private _folderService: FolderService,
    private _counterPartyService: CounterPartyService,
    private _userService: UserService,
    private sss: SidebarStateService,
    private title: Title
  ) {
    super();
    this.sss.setIsNavDisabled(false);
    this.title.setTitle("CDG Capital - Equity Pnl");
  }

  ngOnInit(): void {
    this.fillSearchLists();
    this.criteria = new EquityPnlCriteria();
    this.equities = new Map<string, Equity>();
    this.criteria.Folder = "Folder 1";
    this.criteria.Currency = "MAD";
    this.criteria.StartDate = moment("2020-01-01").toDate();
    this.criteria.EndDate = moment("2020-04-30").toDate();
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

  /**
   * Get Equity Pnl Results
   */
  getPnlEquity(): void {
    this.isLoading = true;
    this.results = [];
    this.positions = [];
    this.equities.clear();
    this.errors = null;
    this.pnlEquityService.GetEquityPnl(this.criteria).subscribe(
      (res) => {
        const keys = Object.keys(res.PnlStates)
        if(keys.length > 0 ){
          // Getting Equity deals details
        keys.map((key) => {
          this.equityService.GetById(+key).subscribe(
            (equity) => {
              this.results.push({ pnl: res.PnlStates[key], equity });
            },
            (err) => {
              this.results.push({ pnl: res.PnlStates[key], equity: null });
            }
          );
        });
        // getting isin details from RefData Api using isin
        this.getEquityFromRefData(res.Position);
        }else{
          this.noDataError = true
          this.isLoading = false
        }
      },
      (err) => {
        this.results = [];
        this.positions = [];
        this.errors = err;
        this.isLoading = false;
      }
    );
  }

  getEquityFromRefData( position ): void {
    Object.keys(position).map((isin) => {
      const equityRefCriteria = new EquitySearchCriteria();
      equityRefCriteria.Equity.Isin = isin;
      this.equityRefService.Search(equityRefCriteria, 1, 1).subscribe(
        (equity) => {
          // check if ref data has any equity with the same isin
          if (equity.body.length == 1) {
            this.positions.push({
              equity: equity.body[0],
              position: position[isin],
              isin,
            });
            this.equities.set(isin, equity.body[0]);
          } else {
            this.positions.push({
              equity: null,
              position: position[isin],
              isin,
            });
          }
        },
        (err) => {
          this.positions.push({
            equity: null,
            position: position[isin],
            isin,
          });

        },
        () => {
          this.expanded = false;
          this.isLoading = false;
        }
      );
    });
  }

  getEquityDetails(isin): Equity {
    return this.equities.get(isin);
  }

  pnlSearchTotal(): number {
    return this.results.reduce((partial_sum, item) => partial_sum + item.pnl.Pnl, 0);
  }
}
