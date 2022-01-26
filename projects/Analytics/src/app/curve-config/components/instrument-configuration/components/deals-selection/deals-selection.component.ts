import { Component, Input, OnInit, SimpleChanges } from "@angular/core";
import { BondService } from "projects/Deals/src/app/bonds/services/bond.service";
import {
  CounterPartyService,
  CurrenciesService,
  DealStatusService,
  DealTypeService,
  FolderService,
} from "projects/Deals/src/app/common/basic.service";
import { FxForwardService } from "projects/Deals/src/app/fxforwards/services/fxforward.service";
import { SwapDealService } from "projects/Deals/src/app/swaps/services/swap.service";
import { forkJoin } from "rxjs";

@Component({
  selector: "app-deals-selection",
  templateUrl: "./deals-selection.component.html",
  styleUrls: ["./deals-selection.component.scss"],
})
export class DealsSelectionComponent implements OnInit {
  @Input() instrument = "";
  dealService;

  searchCriteria = {
    Isin: "",
    Folder: "",
    Currency: "",
    DealType: "",
    DealStatus: "",
    Cpty: "",
    PageNumber: 1,
    PageSize: 999,
  };
  deals = [];
  dealFolders = [];
  dealCurrencies = [];
  dealTypes = [];
  dealStatuses = [];
  dealCounterparties = [];

  columns = [
    [
      "Selection",
      "BondDealKPLUSID",
      "BondISIN",
      "Quantity",
      "Price",
      "ValueDate",
      "TradeDate",
      "DealStatus.ShortName",
    ],
    ["Selection","KPLUSDealId", "TradeDate", "LiquidationDate"],
    ["Selection","ForwardDealKPLUSID", "SpotRate", "AmountCcy1", "ValueDate", "TradeDate"],
  ];
  displayColumns;
  isEmptyResults = true;
  constructor(
    private dealFolderService: FolderService,
    private dealCurrencyService: CurrenciesService,
    private dealTypeService: DealTypeService,
    private dealStatusService: DealStatusService,
    private dealCounterpartyService: CounterPartyService,

    private swapService: SwapDealService,
    private bondService: BondService,
    private fxForwardService: FxForwardService
  ) {}

  ngOnInit(): void {
    this.fillLists();
    this.dealService = this.getService();
  }

  ngOnChanges(changes: SimpleChanges) {
    this.dealService = this.getService();
  }

  fillLists(): void {
    forkJoin([
      this.dealFolderService.getAll(),
      this.dealCurrencyService.getAll(),
      this.dealTypeService.getAll(),
      this.dealStatusService.getAll(),
      this.dealCounterpartyService.getAll(),
    ]).subscribe(
      (res) => {
        this.dealFolders = res[0];
        this.dealCurrencies = res[1];
        this.dealTypes = res[2];
        this.dealStatuses = res[3];
        this.dealCounterparties = res[4];
      },
      (err) => {
        this.dealFolders = [];
        this.dealCurrencies = [];
        this.dealTypes = [];
        this.dealTypes = [];
        this.dealCounterparties = [];
      }
    );
  }

  search(): void {
    if (this.dealService) {
      this.dealService.Search(this.searchCriteria).subscribe(
        (res) => {
          this.deals = res.body.map(x => {
            return {...x, selected : false}
          });
          this.isEmptyResults = false;
        },
        (err) => {
          this.deals = [];
          this.isEmptyResults = true;
        }
      );
    }
  }
  previousSelected: any;
  toggleSelected(obj, event, alldata) {
    if (event.shiftKey) {
      console.log("SHIFT");
      obj.selected = !obj.selected;

      //** here */

    } else if (event.ctrlKey) {
      console.log("CONTROL");
      obj.selected = true;
      this.previousSelected = obj;
    } else {
      this.deals.forEach(element => {
        element.selected = false;
        obj.selected = true;
        this.previousSelected = obj;
      });
    }
  }

  getService() {
    console.log(this.instrument);
    switch (this.instrument) {
      case "SwapDeal":
        this.displayColumns = this.columns[1];
        return this.swapService;
      case "BondDeal":
        this.displayColumns = this.columns[0];
        return this.bondService;
      case "FxForwardDeal":
        this.displayColumns = this.columns[2];
        return this.fxForwardService;
      default:
        return null;
    }
  }
}
