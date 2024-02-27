import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  SimpleChanges,
} from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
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
import {
  Instrument,
  InstrumentMap,
} from "../../models/instrument-configuration.model";
import { DetailsComponent as BondDetails } from "projects/Deals/src/app/bonds/dialogs/details/details.component";
import { DetailsComponent as SwapDetails } from "projects/Deals/src/app/swaps/dialogs/details/details.component";
import { DetailsComponent as FFDetails } from "projects/Deals/src/app/fxforwards/dialogs/details/details.component";

@Component({
  selector: "app-deals-selection",
  templateUrl: "./deals-selection.component.html",
  styleUrls: ["./deals-selection.component.scss"],
})
export class DealsSelectionComponent implements OnInit {
  instrument = InstrumentMap.get(Instrument.SwapDeal);
  instruments = Instrument;
  @Input() InitialDeals = [];
  @Output() dealSelected = new EventEmitter<any>();
  @Output() searchCriteriaSelected = new EventEmitter<any>();
  advancedSearch = false;
  dealService;

  searchCriteria = {
    Isin: "",
    Folder: "",
    Currency: "",
    CurrencyOne: "",
    CurrencyTwo: "",
    DealType: "",
    DealStatus: "",
    Cpty: "",
    PageNumber: 1,
    PageSize: 999,
    KPlusID: null,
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
      "Operations",
    ],
    ["Selection", "KPLUSDealId", "TradeDate", "LiquidationDate", "Operations"],
    [
      "Selection",
      "ForwardDealKPLUSID",
      "SpotRate",
      "AmountCcy1",
      "ValueDate",
      "TradeDate",
      "Operations",
    ],
  ];
  displayColumns;
  isEmptyResults = true;
  isLoading = false;
  errors;
  constructor(
    private dealFolderService: FolderService,
    private dealCurrencyService: CurrenciesService,
    private dealTypeService: DealTypeService,
    private dealStatusService: DealStatusService,
    private dealCounterpartyService: CounterPartyService,

    private swapService: SwapDealService,
    private bondService: BondService,
    private fxForwardService: FxForwardService,

    private dialog: MatDialog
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
    this.isLoading = true;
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
        this.isLoading = false;
      },
      (err) => {
        this.dealFolders = [];
        this.dealCurrencies = [];
        this.dealTypes = [];
        this.dealTypes = [];
        this.dealCounterparties = [];
        this.isLoading = false;
      }
    );
  }
  getDeals(): void {
    this.isLoading = true;
    this.dealService
      .SearchByIds({ ID: this.InitialDeals, FieldsNameList: [] })
      .subscribe(
        (res) => {
          this.deals = res
            .filter((x) => this.InitialDeals.includes(x.ID))
            .map((x) => {
              return { ...x, selected: true };
            });
          this.isEmptyResults = res.length === 0;
          this.isLoading = false;
        },
        (err) => {
          this.deals = [];
          this.isEmptyResults = true;
          this.isLoading = false;
        }
      );
  }

  emitDeals(): void {
    this.dealSelected.emit({
      searchCriteria: this.searchCriteria,
      instrument: this.instrument,
      deals: this.deals
        .filter((x) => x.selected)
        .map((x) => {
          return { ExternalID: x.ID };
        }),
    });
  }

  search(): void {
    if (
      this.instrument === 'FxForwardDeal' &&
      (this.searchCriteria.CurrencyOne === "" ||
        this.searchCriteria.CurrencyTwo === "")
    ) {
      this.errors = "Please choose currencies when searching FxForwards."
      return;
    }
    this.errors = null
    this.dealService = this.getService();

    if (this.dealService) {
      this.isLoading = true;
      if (this.advancedSearch) {
        this.dealService.GetByKplusId(this.searchCriteria.KPlusID).subscribe(
          (res) => {
            this.deals = [{ ...res, selected: false }];
            this.isEmptyResults = res.length === 0;
            this.isEmptyResults = false;
          },
          (err) => {
            this.deals = [];
            this.isEmptyResults = true;
            this.isLoading = false;
          }
        );
      } else {
        this.dealService.Search(this.searchCriteria).subscribe(
          (res) => {
            this.deals = res.body.map((x) => {
              return { ...x, selected: false };
            });
            this.isEmptyResults = res.body.length === 0;
            this.isLoading = false;
          },
          (err) => {
            this.deals = [];
            this.isEmptyResults = true;
            this.isLoading = false;
          }
        );
      }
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

  Details(element): void {
    this.dialog.open(this.getDetailsDialog(), {
      data: {
        element,
      },
      width: "60%",
      height: "80%",
    });
  }

  getDetailsDialog(): any {
    switch (this.instrument) {
      case "SwapDeal":
        return SwapDetails;
      case "BondDeal":
        return BondDetails;
      case "FxForwardDeal":
        return FFDetails;
    }
  }
}
