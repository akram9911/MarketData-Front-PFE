import { Component, OnInit } from "@angular/core";
import * as moment from "moment";
import { forkJoin, Observable } from "rxjs";
import { map } from "rxjs/operators";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { BondService } from "../bonds/services/bond.service";
import {
  CounterParty,
  Currency,
  DealStatus,
  DealType,
  Folder,
  User,
} from "../common/basic.model";
import {
  CounterPartyService,
  CurrenciesService,
  DealStatusService,
  DealTypeService,
  FolderService,
  UserService,
} from "../common/basic.service";
import { EquityService } from "../equity/services/equity.service";
import { FxForwardService } from "../fxforwards/services/fxforward.service";
import { FxSpotService } from "../fxspots/services/fxspot.service";
import { SwapDealService } from "../swaps/services/swap.service";

@Component({
  selector: "app-deals-hub",
  templateUrl: "./deals-hub.component.html",
  styleUrls: ["./deals-hub.component.scss"],
})
export class DealsHubComponent implements OnInit {
  listData = [];
  searchCriteria = {
    Isin: null,
    kplusid: null,
    Folder: null,
    Currency: null,
    DealType: null,
    DealStatus: null,
    User: null,
    Cpty: null,
    PageNumber: 1,
    PageSize: 25,
  };

  currencies: Currency[] = [];
  dealtypes: DealType[] = [];
  dealstatus: DealStatus[] = [];
  folders: Folder[] = [];
  users: User[] = [];
  counterParties: CounterParty[] = [];

  expanded = true;
  isLoadingResults = false;
  advancedSearch = true;

  constructor(
    private bondDealService: BondService,
    private swapDealService: SwapDealService,
    private fxForwardDealService: FxForwardService,
    private fxSpotService: FxSpotService,
    private equityService: EquityService,
    private _currencyService: CurrenciesService,
    private _dealTypeService: DealTypeService,
    private _dealStatusService: DealStatusService,
    private _folderService: FolderService,
    private _counterPartyService: CounterPartyService,
    private _userService: UserService,
    private sss: SidebarStateService
  ) {}

  ngOnInit(): void {
    this.sss.setIsNavDisabled(false);
    this.fillLists();
  }

  fillLists() {
    this._currencyService.getAll().subscribe((res) => (this.currencies = res));
    this._dealTypeService.getAll().subscribe((res) => (this.dealtypes = res));
    this._dealStatusService
      .getAll()
      .subscribe((res) => (this.dealstatus = res));
    this._folderService.GetAllWithoutToken().subscribe((res) => {
      this.folders = res;
    });
    this._userService.getAll().subscribe((res) => {
      this.users = res;
    });
    this._counterPartyService.getAll().subscribe((res) => {
      this.counterParties = res;
    });
  }

  search() {
    this.isLoadingResults = true;
    const obs = [
      this.bondDealService.Search(this.searchCriteria).pipe(
        map((res) => {
          return {
            data: res.body,
            instrument: "Bond deals",
            displayColumns: [
              "BondDealKPLUSID",
              "BondISIN",
              "Quantity",
              "Price",
              "ValueDate",
              "TradeDate",
              "DealStatus.ShortName",
            ],
          };
        })
      ),
      this.swapDealService.Search(this.searchCriteria).pipe(
        map((res) => {
          return {
            data: res.body,
            instrument: "Swap deals",
            displayColumns: ["KPLUSDealId", "TradeDate", "LiquidationDate"],
          };
        })
      ),
      this.fxForwardDealService.Search(this.searchCriteria).pipe(
        map((res) => {
          return {
            data: res.body,
            instrument: "FxForward deals",
            displayColumns: [
              "ForwardDealKPLUSID",
              "SpotRate",
              "AmountCcy1",
              "ValueDate",
              "TradeDate",
            ],
          };
        })
      ),
      this.fxSpotService.Search(this.searchCriteria).pipe(
        map((res) => {
          return {
            data: res.body,
            instrument: "FxSpot deals",
            displayColumns: [
              "SpotDealKPLUSID",
              "SpotRate",
              "AmountCcy1",
              "ValueDate",
              "TradeDate",
            ],
          };
        })
      ),
      this.equityService.Search(this.searchCriteria).pipe(
        map((res) => {
          return {
            data: res.body,
            instrument: "Equity deals",
            displayColumns: [
              "EquityDealKPLUSID",
              "EquityISIN",
              "Quantity",
              "Price",
              "SettlementDate",
              "TradeDate",
            ],
          };
        })
      ),
    ];

    forkJoin(obs).subscribe((res) => {
      this.listData = res.filter((x) => x.data.length > 0);
      this.isLoadingResults = false;
    });
  }

  isDate(e) {
    return (
      moment(e, "YYYY-MM-DDTHH:mm:ss.SSSSSSS", true).isValid() ||
      moment(e, "YYYY-MM-DDTHH:mm:ss", true).isValid()
    );
  }
}
