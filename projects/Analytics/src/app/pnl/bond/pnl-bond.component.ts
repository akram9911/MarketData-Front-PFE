import { Component, OnInit } from "@angular/core";
import { FormControl } from "@angular/forms";
import { Title } from "@angular/platform-browser";
import * as moment from "moment";
import { BondService } from "projects/Deals/src/app/bonds/services/bond.service";
import { BondService as BondRefService } from "projects/ReferentialData/src/app/bonds/services/bond.service";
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
import { Observable, of } from "rxjs";
import { map, startWith, takeUntil } from "rxjs/operators";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { BondPnlCriteria, BondPnlState } from "./models/bond-pnl.model";
import { PnlBondService } from "./services/pnl-bond.service";
import { BondSearchCriteria } from "projects/ReferentialData/src/app/entities/models/bond-search-criteria.model";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { Bond } from "projects/ReferentialData/src/app/bonds/models/bond.model";
import { extractMapDataToApexSeriesData } from "../../helpers/helpers";

@Component({
  selector: "app-pnl-bond",
  templateUrl: "./pnl-bond.component.html",
  styleUrls: ["./pnl-bond.component.scss"],
})
export class PnlBondComponent extends TerminateComponent implements OnInit {
  isLoading = false;
  expanded = true;
  errors;
  criteria: BondPnlCriteria;
  results: any = [];
  positions: any = [];

  searchFolderControl = new FormControl("");
  filteredFolders: Observable<Folder[]>;

  searchUserControl = new FormControl("");
  filteredUsers: Observable<User[]>;

  searchCounterpartyControl = new FormControl("");
  filteredCounterparties: Observable<CounterParty[]>;

  currencies: Currency[] = [];
  dealtypes: DealType[] = [];
  dealstatus: DealStatus[] = [];
  folders: Folder[] = [];
  users: User[] = [];
  counterParties: CounterParty[] = [];

  bonds: Map<string, Bond>;
  noDataError = false

  constructor(
    private bondPnlService: PnlBondService,
    private bondDealService: BondService,
    private bondRefService: BondRefService,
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
    this.title.setTitle("CDG Capital - Bond PNL");
  }

  ngOnInit(): void {
    this.criteria = new BondPnlCriteria();
    this.bonds = new Map<string, Bond>();
    this.criteria.Folder = "Folder 1";
    this.criteria.Currency = "MAD";
    this.criteria.StartDate = moment("2020-09-01").toDate();
    this.criteria.EndDate = moment("2020-09-30").toDate();
    this.fillSearchLists();
    this.sss.NavToogle$.subscribe((res) => {
      this.refreshSeries();
    });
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

  initCharts(titles: string[]): ApexChartOptions[] {
    return [
      {
        title: {
          text: titles[0],
        },
        chart: {
          height: 220,
          type: "bar",
          toolbar: {
            show: true,
            tools: {
              zoomin: true,
              zoom: true,
              zoomout: true,
              reset: true,
              selection: true,
            },
          },
          animations: {
            enabled: false,
          },
        },
        series: [],
        plotOptions: {
          bar: {
            horizontal: false,
            columnWidth: "55%",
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
          tickAmount: 8,
          tickPlacement: "between",
        },
        yaxis: {
          labels: {
            formatter(value) {
              return value.toFixed(2);
            },
          },
        },
      } as ApexChartOptions,
      {
        title: {
          text: titles[1],
        },
        chart: {
          height: 220,
          type: "bar",
          toolbar: {
            show: true,
          },
          animations: {
            enabled: false,
          },
        },
        series: [],
        plotOptions: {
          bar: {
            horizontal: false,
            columnWidth: "55%",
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
          tickAmount: 8,
          tickPlacement: "between",
        },
        yaxis: {
          labels: {
            formatter(value) {
              return value.toFixed(2);
            },
          },
        },
      } as ApexChartOptions,
    ];
  }

  //#region Autocomplete form control methods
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
  //#endregion

  getBondPnl(): void {
    this.errors = null;
    this.results = [];
    this.bonds.clear();
    this.positions = [];
    this.isLoading = true;

    this.bondPnlService.GetBondPnl(this.criteria).subscribe(
      (res) => {
        const keys = Object.keys(res.PnlStates)
        if(keys.length > 0){
          Object.keys(res.PnlStates).map((key) => {
            const Marketcharts = this.initCharts([
              "Market Pnl Explain",
              "Market Sensis at Pnl Date",
            ]);
            const Timecharts = this.initCharts([
              "Time Pnl Explain",
              "Time Sensis at Pnl Date",
            ]);
            Marketcharts[0].series = [
              {
                name: "Market Pnl Explain",
                data: extractMapDataToApexSeriesData(res.PnlStates[key].MarketPnlExplain),
                color: "#333F48",
              },
            ];
            Marketcharts[1].series = [
              {
                name: "Market Sensis at Pnl Date",
                data: extractMapDataToApexSeriesData(
                  res.PnlStates[key].MarketSensiAtPnlDate
                ),
                color: "#658D1B",
              },
            ];
            Timecharts[0].series = [
              {
                name: "Time Pnl Explain",
                data: extractMapDataToApexSeriesData(res.PnlStates[key].TimePnlExplain),
                color: "#333F48",
              },
            ];
            Timecharts[1].series = [
              {
                name: "Time Sensis at Pnl Date",
                data: extractMapDataToApexSeriesData(res.PnlStates[key].TimeSensiAtPnlDate),
                color: "#658D1B",
              },
            ];
            this.bondDealService.GetById(+key).subscribe(
              (bond) => {
                this.results.push({
                  bond,
                  pnl: res.PnlStates[key],
                  Marketcharts,
                  Timecharts,
                });
              },
              (err) => {
                this.results.push({
                  bond: null,
                  pnl: res.PnlStates[key],
                  Marketcharts,
                  Timecharts,
                });
              }
            );
          });
          // Getting Bond positions
          this.getBondFromRefData(res.Position);
        }else {
          this.noDataError = true
          this.isLoading = false
        }

      },
      (err) => {
        this.results = [];
        this.isLoading = false;
        this.errors = err;
      }
    );
  }

  /**
   * getBondFo
   */
  getBondFromRefData(positions: Object): void {
    if (Object.keys(positions).length > 0) {
      Object.keys(positions).map((isin) => {
        const searchCriteria = new BondSearchCriteria();
        searchCriteria.Bond.Isin = isin;
        this.bondRefService.Search(searchCriteria, 1, 1).subscribe(
          (bond) => {
            if (bond.body.length == 1) {
              this.positions.push({
                bond: bond.body[0],
                isin,
                position: positions[isin],
              });

              this.bonds.set(isin, bond.body[0]);
            } else {
              this.positions.push({
                bond: null,
                isin,
                position: positions[isin],
              });
            }
            this.isLoading = false;
            this.expanded = false;
          },
          (err) => {
            this.positions.push({
              bond: null,
              isin,
              position: positions[isin],
            });
            this.isLoading = false;
            this.expanded = false;
          }
        );
      });
    } else {
      this.isLoading = false;
      this.expanded = false;
    }
  }

  getBond(isin): string {
    return this.bonds.get(isin)?.Name || isin;
  }



  refreshSeries(): void {
    // refresh all series in the results object [Charts property]
    this.results.map((x) => {
      x.Marketcharts[0].series = [...x.Marketcharts[0].series];
      x.Marketcharts[1].series = [...x.Marketcharts[1].series];
      x.Timecharts[0].series = [...x.Timecharts[0].series];
      x.Timecharts[1].series = [...x.Timecharts[1].series];
    });
  }

  pnlSearchTotal(): number {
    return 0;
  }
}
