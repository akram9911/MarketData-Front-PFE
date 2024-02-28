import { COMMA, ENTER, N } from "@angular/cdk/keycodes";
import { Component, ElementRef, OnInit, ViewChild } from "@angular/core";
import { FormControl } from "@angular/forms";
import { MatLegacyAutocompleteSelectedEvent as MatAutocompleteSelectedEvent } from "@angular/material/legacy-autocomplete";
import { MatLegacyChipInputEvent as MatChipInputEvent } from "@angular/material/legacy-chips";
import * as moment from "moment";
import { EquityService } from "src/app/business-modules/referential-data/actions/services/equity.service";
import { BondService } from "src/app/business-modules/referential-data/bonds/services/bond.service";
import { CorporateActionService } from "src/app/business-modules/referential-data/corporate-action/services/corporate-action.service";
import { forkJoin } from "rxjs";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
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
import { DealHubType, DealService } from "./services/deal.service";
import { DetailsComponent as BondDetails } from "../bonds/dialogs/details/details.component";
import { DetailsComponent as EquityDetails } from "../equity/dialogs/details/details.component";
import { DetailsComponent as SwapDetails } from "../swaps/dialogs/details/details.component";
import { DetailsComponent as FxForwardDetails } from "../fxforwards/dialogs/details/details.component";
import { DetailsComponent as FxSpotDetails } from "../fxspots/dialogs/details/details.component";
import { DetailsComponent as RepoDetails } from "../repos/dialogs/details/details.component";
import { DetailsComponent as IamDetails } from "../interbank/dialogs/details/details.component";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";

@Component({
  selector: "app-deals-hub",
  templateUrl: "./deals-hub.component.html",
  styleUrls: ["./deals-hub.component.scss"],
})
export class DealsHubComponent implements OnInit {
  listData = [];
  searchCriteria = {
    Isin: null,
    FolderID: null,
    CurrencyID: null,
    DealTypeID: null,
    DealStatusID: null,
    UserID: null,
    CptyID: null,
    KPlusID: null,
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

  INSTRUMENT_CONFIGS = new Map<string, any>([
    [
      "BondDeal",
      {
        cols: [
          "BondDealKPLUSID",
          "BondISIN",
          "Quantity",
          "Price",
          "ValueDate",
          "TradeDate",
          "Operations",
        ],
        detailsDialog: BondDetails,
        type: DealHubType.Bond,
      },
    ],
    [
      "EquityDeal",
      {
        cols: [
          "EquityDealKPLUSID",
          "EquityISIN",
          "Quantity",
          "Price",
          "SettlementDate",
          "TradeDate",
          "Operations",
        ],
        detailsDialog: EquityDetails,
        type: DealHubType.Equity,
      },
    ],
    [
      "SwapDeal",
      {
        cols: ["KPLUSDealId", "TradeDate", "LiquidationDate", "Operations"],
        detailsDialog: SwapDetails,
        type: DealHubType.Swap,
      },
    ],
    [
      "FXForward",
      {
        cols: [
          "ForwardDealKPLUSID",
          "SpotRate",
          "AmountCcy1",
          "ValueDate",
          "TradeDate",
          "Operations",
        ],
        detailsDialog: FxForwardDetails,
        type: DealHubType.FXForward,
      },
    ],
    [
      "FXSpot",
      {
        cols: [
          "SpotDealKPLUSID",
          "SpotRate",
          "AmountCcy1",
          "ValueDate",
          "TradeDate",
          "Operations",
        ],
        detailsDialog: FxSpotDetails,
        type: DealHubType.FXSpot,
      },
    ],
    [
      "RepoDeal",
      {
        cols: [
          "RepoDealKPLUSId",
          "BondISIN",
          "TradeDate",
          "ValueDate",
          "Operations",
        ],
        detailsDialog: RepoDetails,
        type: DealHubType.Repo,
      },
    ],
    [
      "IamDeal",
      {
        cols: [
          "IamDealKPLUSId",
          "Amount",
          "TradeDate",
          "ValueDate",
          "Operations",
        ],
        detailsDialog: IamDetails,
        type: DealHubType.Iam,
      },
    ],
  ]);

  pageSizeOptions = [10, 25, 50, 100];
  constructor(
    private dealService: DealService,
    private _currencyService: CurrenciesService,
    private _dealTypeService: DealTypeService,
    private _dealStatusService: DealStatusService,
    private _folderService: FolderService,
    private _counterPartyService: CounterPartyService,
    private _userService: UserService,
    private sss: SidebarStateService,
    private dialog: MatDialog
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
    this._folderService.getAll().subscribe((res) => {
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
    this.dealService
      .Search({
        ...this.searchCriteria,
        KPlusID: [this.searchCriteria.KPlusID],
      })
      .subscribe((res) => {
        this.listData = [];
        Object.keys(res).map((k) => {
          const i = this.INSTRUMENT_CONFIGS.get(k.replace("Result", ""));
          if (res[k].Count) {
            this.listData.push({
              instrument: k.replace("Result", ""),
              data: res[k].List,
              count: res[k].Count,
              displayColumns: i.cols,
              dealHubType: i.type,
              pageSize: 25,
              pIndex: 0,
              pageIndex: function () {
                return ++this.pIndex;
              },
            });
          }
        });
        this.isLoadingResults = false;
      });
  }

  getPaginatedList(event, idx) {
    const { pageIndex, pageSize } = event;
    this.isLoadingResults = true;
    this.listData[idx].pageSize = event?.pageSize;
    this.dealService
      .GetPaginateList({
        ...this.searchCriteria,
        KPlusID: [this.searchCriteria.KPlusID],
        DealHubType: this.listData[idx].dealHubType,
        PageNo: pageIndex + 1,
        PageSize: this.listData[idx].pageSize,
      })
      .subscribe(
        (res) => {
          this.listData[idx].data = res.List;
          this.isLoadingResults = false;
        },
        (err) => {
          this.isLoadingResults = false;
        }
      );
  }

  isDate(e) {
    return (
      moment(e, "YYYY-MM-DDTHH:mm:ss.SSSSSSS", true).isValid() ||
      moment(e, "YYYY-MM-DDTHH:mm:ss", true).isValid()
    );
  }

  selectIsin(isins) {
    this.searchCriteria.Isin = isins;
  }
  //Dialogs
  Details(element, instrument) {
    const { detailsDialog, type } = this.INSTRUMENT_CONFIGS.get(instrument);
    this.dialog.open(detailsDialog, {
      width: "70%",
      height: "80%",
      data: {
        element,
        source: "dealHub",
        instrument: type,
      },
    });
  }

  Export() {
    const FieldGroups = this.listData.map((d) => {
      return {
        Label: d.instrument,
        GroupName: d.instrument + "FieldsNameList",
        SubGroups: [{ Label: d.instrument }],
      };
    });

    const AllFieldGroups = [
      "BondDealFieldsNameList",
      "EquityDealFieldsNameList",
      "IamDealFieldsNameList",
      "RepoDealFieldsNameList",
      "SwapDealFieldsNameList",
      "FXForwardFieldsNameList",
      "FXSpotFieldsNameList",
    ];
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export Deals",
        project: "deals",
        FieldGroups,
      },
      width: "70%",
      autoFocus: false,
      maxHeight: "90vh",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.searchCriteria.KPlusID = [this.searchCriteria.KPlusID];
        this.isLoadingResults = true;
        const model = Object.assign(
          {},
          this.searchCriteria,
          ...result,
          ...AllFieldGroups.filter(
            (x) => !Object.keys(Object.assign({}, ...result)).includes(x)
          ).map((x) => {
            return { [x]: [] };
          })
        );
        this.dealService.Download(model, "Deals.xlsx").subscribe(
          (response) => {
            this.isLoadingResults = false;
          },
          (err) => {
            //error
            this.isLoadingResults = false;
          }
        );
      }
    });
  }
}
