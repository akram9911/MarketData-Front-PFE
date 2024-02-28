import { Component, OnInit } from "@angular/core";
import { FormControl } from "@angular/forms";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { Title } from "@angular/platform-browser";
import * as moment from "moment";
import {
  CounterParty,
  DealStatus,
  Folder,
  User,
} from "projects/Deals/src/app/common/basic.model";
import {
  CounterPartyService,
  DealStatusService,
  FolderService,
  UserService,
} from "projects/Deals/src/app/common/basic.service";
import { SwapDeal } from "projects/Deals/src/app/swaps/models/swap.model";
import { SwapDealService } from "projects/Deals/src/app/swaps/services/swap.service";
import { Observable, of } from "rxjs";
import { map, startWith, takeUntil } from "rxjs/operators";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { PnlExplainComponent } from "./dialogs/pnl-explain/pnl-explain.component";
import { SwapPnlCriteria, SwapPnlResult } from "./models/swap-pnl.model";
import { PnlSwapService } from "./services/pnl-swap.service";

@Component({
  selector: "app-pnl-swap",
  templateUrl: "./pnl-swap.component.html",
  styleUrls: ["./pnl-swap.component.scss"],
})
export class PnlSwapComponent extends TerminateComponent implements OnInit {
  isLoading = false;
  expanded = true;
  errors;

  displayedColumns: string[] = ["StartDate", "MaturityDate"];

  criteria: SwapPnlCriteria;
  results: any = [];

  dealstatus: DealStatus[] = [];
  folders: Folder[] = [];
  users: User[] = [];
  counterParties: CounterParty[] = [];

  constructor(
    private sss: SidebarStateService,
    private title: Title,
    private swapPnlService: PnlSwapService,
    private swapService: SwapDealService,
    private _dealStatusService: DealStatusService,
    private _folderService: FolderService,
    private _counterPartyService: CounterPartyService,
    private _userService: UserService,
    private dialog: MatDialog
  ) {
    // call for terminate super coonstructor
    super();
    this.sss.setIsNavDisabled(false);
    this.title.setTitle("CDG Capital - PnL");
  }

  ngOnInit(): void {
    this.criteria = new SwapPnlCriteria();
    this.fillSearchLists();
  }

  initSensiChart(seriesTitle: string): ApexChartOptions {
    return {
      title: {
        text: seriesTitle,
      },
      chart: {
        height: 200,
        type: "bar",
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
      xaxis: {},
      yaxis: {
        labels: {
          formatter(value) {
            return value.toFixed(2);
          },
        },
      },
    } as ApexChartOptions;
  }

  fillSearchLists() {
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

  getPnlSwap(): void {
    this.isLoading = true;
    this.results = [];
    this.swapPnlService.GetSwapPnl(this.criteria).subscribe(
      (res) => {
        Object.keys(res.PnlStates).map((key) => {
          this.swapService.GetById(+key).subscribe(
            (swap) => {
              this.results.push({ swap, pnl: res.PnlStates[key] });
            },
            (err) => {
              this.results.push({ swap: null, pnl: res.PnlStates[key] });
            }
          );
        });
        this.expanded = false;
        this.isLoading = false;
      },
      (err) => {
        this.errors = err;
        this.isLoading = false;
      }
    );
  }

  selectItem(value, key) {
    this.criteria[key] = value;
  }

  pnlSearchTotal(): number {
    return this.results.reduce(
      (partial_sum, item) => partial_sum + item.pnl.Pnl,
      0
    );
  }

  OpenPnlExplain(pnl): void {
    this.dialog.open(PnlExplainComponent, {
      data: pnl,
      width: "70%",
      height: "90%",
      maxHeight: "100vh",
    });
  }
}
