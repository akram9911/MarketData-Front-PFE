import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { BasicModel, CounterParty, Currency, DealStatus, Folder, User } from 'projects/Deals/src/app/common/basic.model';
import { CounterPartyService, CurrenciesService, DealStatusService, FolderService, UserService } from 'projects/Deals/src/app/common/basic.service';
import { FxForwardService } from 'projects/Deals/src/app/fxforwards/services/fxforward.service';
import { Observable, of } from 'rxjs';
import { map, startWith, takeUntil } from 'rxjs/operators';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { TerminateComponent } from 'src/app/core/ui/components/terminate/terminate.component';
import { FxForwardPnlCriteria } from './models/fx-forward-pnl-criteria.model';
import { PnlFxForwardService } from './services/pnl-fx-forward.service';

@Component({
  selector: 'app-pnl-fx-forward',
  templateUrl: './pnl-fx-forward.component.html',
  styleUrls: ['./pnl-fx-forward.component.scss']
})
export class PnlFxForwardComponent extends TerminateComponent implements OnInit {
  isLoading = false;
  expanded = true;
  errors;
  criteria: FxForwardPnlCriteria;
  results: any = [];

  folders : Folder[] = []
  currencies : Currency[] = []
  dealStatuses : DealStatus[] = []
  users : User[] = []
  counterparties : CounterParty[] = []

  searchFolderControl = new FormControl("");
  filteredFolders: Observable<Folder[]>;

  searchUserControl = new FormControl("");
  filteredUsers: Observable<User[]>;

  searchCounterpartyControl = new FormControl("");
  filteredCounterparties: Observable<CounterParty[]>;


  constructor(
    private pnlService : PnlFxForwardService,
    private fxForwardService : FxForwardService,
    private folderService : FolderService,
    private currencyService : CurrenciesService,
    private dealStatusService : DealStatusService,
    private userService : UserService,
    private counterpartyService : CounterPartyService,
    private sss : SidebarStateService,
    private title : Title) {
      super()
      this.sss.setIsNavDisabled(false);
      this.title.setTitle("CDG Capital - FxForward Pnl")
     }

  ngOnInit(): void {
    this.criteria = new FxForwardPnlCriteria();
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


  getPnlFxForward(): void {
    this.isLoading = true;
    this.results = [];
    this.errors = null
    this.pnlService.GetFxForwardPnl(this.criteria).subscribe(
      (res) => {
        Object.keys(res.PnlStates).map((key) => {
          this.fxForwardService.GetById(+key).subscribe(
            (fxForward) => {
              this.results.push({ pnl: res.PnlStates[key], fxForward });
            },
            (err) => {
              this.results.push({ pnl: res.PnlStates[key], fxForward: null });
            }
          );
        });
      },
      (err) => {
        this.results = [];
        this.errors = err;
        this.isLoading = false;
      }
    );
  }

}
