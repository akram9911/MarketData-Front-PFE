import { Component, OnInit } from "@angular/core";
import { FormControl } from "@angular/forms";
import { Title } from "@angular/platform-browser";
import * as moment from "moment";
import {
  CounterParty,
  Currency,
  DealStatus,
  Folder,
  User,
} from "projects/Deals/src/app/common/basic.model";
import {
  CounterPartyService,
  CurrenciesService,
  DealStatusService,
  FolderService,
  UserService,
} from "projects/Deals/src/app/common/basic.service";
import { FxForwardService } from "projects/Deals/src/app/fxforwards/services/fxforward.service";
import { FxSpotService } from "projects/Deals/src/app/fxspots/services/fxspot.service";
import { Observable, of } from "rxjs";
import { map, startWith, takeUntil } from "rxjs/operators";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { FxSpotPnlCriteria } from "./models/pnl-fxspot-criteria.model";
import { PnlFxSpotService } from "./services/pnl-fx-spot.service";

@Component({
  selector: "pnl-fx-spot",
  templateUrl: "./pnl-fx-spot.component.html",
  styleUrls: ["./pnl-fx-spot.component.scss"],
})
export class PnlFxSpotComponent extends TerminateComponent implements OnInit {
  isLoading = false;
  expanded = true;
  errors;
  criteria: FxSpotPnlCriteria;
  results: any = [];

  folders: Folder[] = [];
  currencies: Currency[] = [];
  dealStatuses: DealStatus[] = [];
  users: User[] = [];
  counterparties: CounterParty[] = [];

  searchFolderControl = new FormControl("");
  filteredFolders: Observable<Folder[]>;

  searchUserControl = new FormControl("");
  filteredUsers: Observable<User[]>;

  searchCounterpartyControl = new FormControl("");
  filteredCounterparties: Observable<CounterParty[]>;

  constructor(
    private pnlService: PnlFxSpotService,
    private fxSpotService: FxSpotService,
    private folderService: FolderService,
    private currencyService: CurrenciesService,
    private dealStatusService: DealStatusService,
    private userService: UserService,
    private counterpartyService: CounterPartyService,
    private sss: SidebarStateService,
    private title: Title
  ) {
    super();
    this.sss.setIsNavDisabled(false);
    this.title.setTitle("CDG Capital - FxSpot Pnl");
  }

  ngOnInit(): void {
    this.criteria = new FxSpotPnlCriteria();
    this.criteria.Folder = "Folder 1";
    this.criteria.StartDate = moment("2019-02-10").toDate();
    this.criteria.EndDate = moment("2019-04-10").toDate();
    this.fillSearchLists();
  }

  fillSearchLists() {
    this.currencyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.currencies = res));
    this.dealStatusService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.dealStatuses = res));
    this.folderService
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
    this.userService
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
    this.counterpartyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.counterparties = res;
        this.filteredCounterparties = of(this.counterparties);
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
    return this.counterparties.filter((x) =>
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

  getPnlFxSpot(): void {
    this.isLoading = true;
    this.results = [];
    this.errors = null;
    this.pnlService.GetFxSpotPnl(this.criteria).subscribe(
      (res) => {
        Object.keys(res.PnlStates).map((key) => {
          this.fxSpotService.GetById(+key).subscribe(
            (fxSpot) => {
              this.results.push({ pnl: res.PnlStates[key], fxSpot });
            },
            (err) => {
              this.results.push({ pnl: res.PnlStates[key], fxSpot: null });
            }
          );
        });
        this.isLoading = false;
      },
      (err) => {
        this.results = [];
        this.errors = err;
        this.isLoading = false;
      }
    );
  }
}
