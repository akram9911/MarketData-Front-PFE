import { Component, OnInit, ViewChild } from "@angular/core";
import { FxforwardService } from "./services/fxforward.service";
import { FXForward } from "./models/fxforward.model";
import {
  MatTableDataSource,
  PageEvent,
  MatPaginator,
  MatSort,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
import { HttpHeaders } from "@angular/common/http";
import { Currency, CurrencyMap } from "src/app/core/models/enums/currency.enum";
import { Title } from "@angular/platform-browser";
import { DetailsComponent } from "./dialogs/details/details.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { AddComponent } from "./dialogs/add/add.component";
import { GraphHelpers } from "src/app/core/graphs/graph-helpers";
import { ExportType } from "mat-table-exporter";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { FxForwardSearchCriteria } from "./models/search/fxforward-search-criteria.model";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import * as Titles from "../../../../../src/app/core/common/strings";

@Component({
  selector: "app-fx-forward",
  templateUrl: "./fx-forward.component.html",
  styleUrls: ["./fx-forward.component.scss"],
})
export class FxForwardComponent extends BasicCRUDComponent {
  data: FXForward[] = [];

  //Currency Selections
  CC1: Currency;
  CC2: Currency;
  currencies = Currency;
  currenciesMap = CurrencyMap;
  COMBOS = [
    {
      CC1: Currency.EUR,
      CC2: Currency.USD,
    },
    {
      CC1: Currency.USD,
      CC2: Currency.GBP,
    },
    {
      CC1: Currency.USD,
      CC2: Currency.JPY,
    },
  ];
  currencyCombo;

  searchCriteria: FxForwardSearchCriteria;

  //Graph Props
  gradient = true;
  xAxis = true;
  yAxis = true;
  grdient = true;
  timeline = true;
  view: any[] = [1300, 300];
  colorScheme = {
    domain: ["#106d60"],
  };
  xAxisTicks = [];
  series: any[] = [];
  rateData: any;

  xtickformat = GraphHelpers.xTickDateFormat;

  advancedSearch : boolean = false

  /**
   * Fx Forward Component constructor
   * @param _fxforwardService
   * @param titleService
   */
  constructor(
    private _fxforwardService: FxforwardService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService
  ) {
    super(dialog, _sss, titleService, snackBarNotification);
    this.title = Titles.fxforwardTitle;
    this.displayedColumns = this.columns = [
      "MaturityDate",
      "Rate",
      "TradeDate",
      "CreatedOn",
      "Operations",
    ];
    this.searchCriteria = new FxForwardSearchCriteria();
    this.expanded = true;
  }

  ngOnInit() {
    super.ngOnInit();
    this.currencyCombo = this.COMBOS[0];
    this.getPagedList(null);
  }

  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) this.pageSize = event.pageSize;
    this._fxforwardService
      .GetPagedList(
        this.pageIndex(),
        this.pageSize,
        this.currencyCombo.CC1,
        this.currencyCombo.CC2
      )
      .subscribe(
        (response) => {
          this.isEmptyResults = false;

          this.listData.data = response.body;
          this.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._fxforwardService);
          this.generateGraphData();
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  // Search(event?: PageEvent) {
  //   if (this.currencyCombo != null) {
  //     this.isLoadingResults = true;
  //     if (event != null) {
  //       this.pageSize = event.pageSize;
  //     }
  //     this.searchCriteria.ccy1 = this.currencyCombo.CC1
  //     this.searchCriteria.ccy2 = this.currencyCombo.CC2
  //     this.searchCriteria.pageNo = this.pageIndex()
  //     this.searchCriteria.pageSize = this.pageSize

  //     this._fxforwardService
  //       .SearchCurrency(
  //         this.searchCriteria
  //       )
  //       .subscribe(
  //         response => {
  //           this.isEmptyResults = false;
  //           this.listData = new MatTableDataSource(response);
  //           this.data = response;
  //           this.listData.sort = this.sort;
  //           this.isLoadingResults = false;
  //           this.generateGraphData();
  //           this.length = response.length

  //         },
  //         err => {
  //           this.listData.data = [];
  //           this.data = [];
  //           this.generateGraphData();
  //           this.isEmptyResults = true;
  //           this.isLoadingResults = false;
  //         }
  //       );
  //     return event;
  //   }
  // }

  /**
   * Generate graph series from the result data
   */
  generateGraphData() {
    this.rateData = [];
    this.series = [];
    this.xAxisTicks = GraphHelpers.generateXAxisTicks(
      this.data,
      10,
      "MaturityDate"
    );
    if (this.data.length > 0) {
      this.data.sort((a, b) => (a.MaturityDate > b.MaturityDate ? 1 : -1));
      this.data.forEach((element) => {
        this.rateData.push({
          name: new Date(element.MaturityDate.toString()).getTime(),
          value: element.Rate,
          data: element,
        });
      });
      this.series = [
        {
          name: "Rate",
          series: this.rateData,
        },
      ];
    }
  }

  refresh(event?: PageEvent) {
    console.log("Refresh Method")
    if (
      this.searchCriteria.tradeDateEnd != null ||
      this.searchCriteria.tradeDateStart != null ||
      this.searchCriteria.maturityDateStart != null ||
      this.searchCriteria.maturityDateEnd != null
    ) {
      this.applySearchCriteria(event);
    } else {
      this.getPagedList(event);
    }
    return event;
  }

  applySearchCriteria(event?: PageEvent) {
    if (event != null) this.pageSize = event.pageSize;
    this.searchCriteria.pageSize = this.pageSize;
    this.searchCriteria.pageNo = this.pageIndex();
    this.searchCriteria.ccy1 = this.currencyCombo.CC1;
    this.searchCriteria.ccy2 = this.currencyCombo.CC2;
    this._fxforwardService.SearchCurrency(this.searchCriteria).subscribe(
      response=> {
        this.isEmptyResults = false;
        this.listData.data = response.body;
        this.data = response.body;
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.updateLength(response.headers, this._fxforwardService);
        this.generateGraphData();
      },
      (err) => {
        this.listData.data = [];
        this.data = [];
        this.generateGraphData();
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
  }

  onSelect(ev) {
    this.Details(ev.data);
  }

  Details(element: FXForward) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element,
        currency: this.currencyCombo,
        columns: this.displayedColumns,
      },
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  Audit(element: FXForward) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: {
        element: element,
        currency: this.currencyCombo,
      },
      width: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
        this.showNotification("Fx Forward restored");
      }
    });
  }

  Edit(element: FXForward) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: {
        element: element,
        currency: this.currencyCombo,
        columns: this.displayedColumns,
      },
      autoFocus: false,
      width: "40%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
        this.showNotification("Fx Forward edited");
      }
    });
  }

  Delete(element: FXForward) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
        element: element,
        currency: this.currencyCombo,
      },
      autoFocus: false,
      width: "40%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
        this.showNotification("Fx Forward deleted");
      }
    });
  }

  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      data: {
        currency: this.currencyCombo,
        columns: this.displayedColumns,
      },
      autoFocus: false,
      width: "40%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
        this.showNotification("Fx Forward added");
      } else if (result == 0) {
        this.showNotification("An error occured !");
      }
    });
  }

  //Toast
  showNotification(message) {
    this.snackBarNotification.open(message, "Ok", {
      duration: 3000,
    });
  }
}
