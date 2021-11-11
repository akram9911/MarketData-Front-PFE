import { Component, OnInit } from "@angular/core";
import { FormControl } from "@angular/forms";
import { Title } from "@angular/platform-browser";
import * as moment from "moment";
import {
  BasicModel,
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
import { Observable, of } from "rxjs";
import { map, startWith, takeUntil } from "rxjs/operators";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { extractMapDataToApexSeriesData } from "../../helpers/helpers";
import { FxForwardPnlCriteria } from "./models/fx-forward-pnl-criteria.model";
import { FxForwardPnlExplain } from "./models/fx-forward-pnl-result.model";
import { PnlFxForwardService } from "./services/pnl-fx-forward.service";

@Component({
  selector: "app-pnl-fx-forward",
  templateUrl: "./pnl-fx-forward.component.html",
  styleUrls: ["./pnl-fx-forward.component.scss"],
})
export class PnlFxForwardComponent
  extends TerminateComponent
  implements OnInit
{
  isLoading = false;
  expanded = true;
  errors;
  criteria: FxForwardPnlCriteria;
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

  //charts
  Ccy1DiscountingMarketExplainChart : Partial<ApexChartOptions>
  Ccy2DiscountingMarketExplainChart : Partial<ApexChartOptions>

  constructor(
    private pnlService: PnlFxForwardService,
    private fxForwardService: FxForwardService,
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
    this.title.setTitle("CDG Capital - FxForward Pnl");
  }

  ngOnInit(): void {
    this.criteria = new FxForwardPnlCriteria();
    this.criteria.CurrencyOne = "EUR";
    this.criteria.CurrencyTwo = "USD";
    this.criteria.Folder = "Folder 1";
    this.criteria.StartDate = moment("2019-02-10").toDate();
    this.criteria.EndDate = moment("2019-04-10").toDate();
    this.initCharts();
    this.fillSearchLists();

    this.sss.NavToogle$.subscribe(res => {
      this.refreshSeries();
    })
  }

  initCharts() : void {
    this.Ccy1DiscountingMarketExplainChart = {
      title: {
        text: "CCy1 Discounting Market Explain",
      },
      chart: {
        height: 240,
        type: "bar",
        toolbar: {
          show: true,
          export: {
            csv: {
              filename: "Ccy1DiscountingMarketExplain",
              columnDelimiter: ",",
              headerCategory: "Pricing Date",
              headerValue: "value",
              dateFormatter(timestamp) {
                return timestamp;
              },
            },
          },
        },
      },
      series: [],
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: "90%",
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        show: true,
        width: 2,
        colors: ["transparent"],
      },
      noData: {
        text: "No Data",
        align: "center",
        verticalAlign: "middle",
        offsetX: 0,
        offsetY: 0,
        style: {
          color: "#202E33",
          fontSize: "20px",
          fontFamily: "Roboto",
        },
      },
      xaxis: {
        tickAmount: 10,
      },
      yaxis: {
        labels: {
          formatter: function (value) {
            return value.toFixed(2);
          },
        },
      },
    };
    this.Ccy2DiscountingMarketExplainChart = {
      title: {
        text: "CCy2 Discounting Market Explain",
      },
      chart: {
        height: 240,
        type: "bar",
        toolbar: {
          show: true,
          export: {
            csv: {
              filename: "Ccy2DiscountingMarketExplain",
              columnDelimiter: ",",
              headerCategory: "Pricing Date",
              headerValue: "value",
              dateFormatter(timestamp) {
                return timestamp;
              },
            },
          },
        },
      },
      series: [],
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: "90%",
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        show: true,
        width: 2,
        colors: ["transparent"],
      },
      noData: {
        text: "No Data",
        align: "center",
        verticalAlign: "middle",
        offsetX: 0,
        offsetY: 0,
        style: {
          color: "#202E33",
          fontSize: "20px",
          fontFamily: "Roboto",
        },
      },
      xaxis: {
        tickAmount: 10,
      },
      yaxis: {
        labels: {
          formatter: function (value) {
            return value.toFixed(2);
          },
        },
      },
    };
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
    this.errors = null;
    this.pnlService.GetFxForwardPnl(this.criteria).subscribe(
      (res) => {
        Object.keys(res.PnlStates).map((key) => {
          //generate apex chart data for each position
          this.generateChartsData(res.PnlStates[key].PnlExplain)

          this.fxForwardService.GetById(+key).subscribe(
            (fxForward) => {
              this.results.push({ pnl: res.PnlStates[key], fxForward });
            },
            (err) => {
              this.results.push({ pnl: res.PnlStates[key], fxForward: null });
            }
          );
        });
        this.isLoading = false
      },
      (err) => {
        this.results = [];
        this.errors = err;
        this.isLoading = false;
      }
    );
  }

  generateChartsData(data : FxForwardPnlExplain) : void {
    this.Ccy1DiscountingMarketExplainChart.series = [{
      name : "CCy1 Discounting Market Explain ",
      data : extractMapDataToApexSeriesData(data.Ccy1DiscountingMarketExplain),
      color :"#333f48"
    }]
    this.Ccy2DiscountingMarketExplainChart.series = [{
      name : "CCy2 Discounting Market Explain ",
      data : extractMapDataToApexSeriesData(data.Ccy2DiscountingMarketExplain),
      color :"#658d1b"
    }]
  }

  refreshSeries() : void {
    this.Ccy1DiscountingMarketExplainChart.series  = [...this.Ccy1DiscountingMarketExplainChart.series]
    this.Ccy2DiscountingMarketExplainChart.series  = [...this.Ccy2DiscountingMarketExplainChart.series]
  }
}
