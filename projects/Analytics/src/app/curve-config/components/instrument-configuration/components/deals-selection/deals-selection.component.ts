import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  SimpleChanges,
} from "@angular/core";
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
import { Instrument } from "../../models/instrument-configuration.model";

@Component({
  selector: "app-deals-selection",
  templateUrl: "./deals-selection.component.html",
  styleUrls: ["./deals-selection.component.scss"],
})
export class DealsSelectionComponent implements OnInit {
  instrument = "";
  instruments = Instrument;
  @Input() InitialDeals = [];
  @Output() dealSelected = new EventEmitter<any[]>();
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
    ["Selection", "KPLUSDealId", "TradeDate", "LiquidationDate"],
    [
      "Selection",
      "ForwardDealKPLUSID",
      "SpotRate",
      "AmountCcy1",
      "ValueDate",
      "TradeDate",
    ],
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
    if (this.InitialDeals.length > 0) {
      this.getDeals();
    }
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
  getDeals(): void {
    this.dealService
      .SearchByIds({ ID: this.InitialDeals, FieldsNameList: [] })
      .subscribe(
        (res) => {
          this.deals = res
            .filter((x) => this.InitialDeals.includes(x.ID))
            .map((x) => {
              return { ...x, selected: true };
            });
          this.isEmptyResults = false;
        },
        (err) => {
          this.deals = [];
          this.isEmptyResults = true;
        }
      );
  }

  emitDeals(): void {
    this.dealSelected.emit(
      this.deals.filter((x) => x.selected).map((x) => x.ID)
    );
  }

  search(): void {
    this.dealService = this.getService();

    if (this.dealService) {
      this.dealService.Search(this.searchCriteria).subscribe(
        (res) => {
          this.deals = res.body.map((x) => {
            return { ...x, selected: false };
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
  toggleSelection(ev): void {
    this.deals.forEach((d) => {
      d.selected = ev.checked;
    });
    this.emitDeals();
  }
  getService() {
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
