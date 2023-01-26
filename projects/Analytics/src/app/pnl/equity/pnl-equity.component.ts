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
import { Equity } from "src/app/business-modules/referential-data/components/actions/models/equity.model";
import { EquitySearchCriteria } from "src/app/business-modules/referential-data/components/actions/models/search/equity-search-criteria.model";
import { EquityService as EquityReferentialService } from "src/app/business-modules/referential-data/components/actions/services/equity.service";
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

  equities: Map<string, Equity>;
  noDataError = false;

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
      });
    this._userService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.users = res;
      });
    this._counterPartyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.counterParties = res;
      });
  }

  selectItem(value, key) {
    this.criteria[key] = value;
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
        const keys = Object.keys(res.PnlStates);
        if (keys.length > 0) {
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
        } else {
          this.noDataError = true;
          this.isLoading = false;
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

  getEquityFromRefData(position): void {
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
    return this.results.reduce(
      (partial_sum, item) => partial_sum + item.pnl.Pnl,
      0
    );
  }
}
