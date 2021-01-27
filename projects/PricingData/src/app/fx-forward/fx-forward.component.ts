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
import { Currency, CurrencyMap } from "../common/enums/currency.enum";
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
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { FXFORWARD_FIELDNAMES } from "../common/fieldnames";
import { of } from "rxjs";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { ActivatedRoute } from "@angular/router";
import { LabelConfig } from "src/app/core/ui/components/label-config/models/label-config.model";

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

  advancedSearch: boolean = false;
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
    private _sss: SidebarStateService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification,route);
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
    this.SEARCH_CONTRAINT = () => {
      if (this.advancedSearch) {
        return (
          this.searchCriteria.tradeDateEnd != null ||
          this.searchCriteria.tradeDateStart != null ||
          this.searchCriteria.maturityDateStart != null ||
          this.searchCriteria.maturityDateEnd != null
        );
      } else {
        return this.searchCriteria.tradeDateStart != null;
      }
    };
  }

  ngOnInit() {
    super.ngOnInit();
    this.currencyCombo = this.COMBOS[0];
    this.getPagedList(null);
    console.log("After Super")
    console.log(this.labels)
  }

  getPagedList(event?: PageEvent) {
    super.getPagedList(event);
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

  applySearchCriteria(event?: PageEvent, firstCallIndex = null) {
    super.applySearchCriteria(event, firstCallIndex);
    this.searchCriteria.pageSize = this.pageSize;
    this.searchCriteria.pageNo = this.pageIndex();
    this.searchCriteria.ccy1 = this.currencyCombo.CC1;
    this.searchCriteria.ccy2 = this.currencyCombo.CC2;
    this._fxforwardService.SearchCurrency(this.searchCriteria).subscribe(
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

  updateDates(ev){
    this.searchCriteria.tradeDateStart = this.searchCriteria.tradeDateEnd = SHORTDATE(ev.value)
  }

  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export FxFowards",
        FieldGroups: [
          {
            Label: "FxForward",
            GroupName: "FXForwardFieldsNameList",
            SubGroups: this.groupLabels("FXForward"),
          },
        ],
      },
      width: "60%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.downloadLoading = true;
        let model = Object.assign({}, this.searchCriteria, ...result);
        this._fxforwardService
          .Download(model, "FxFowards.xlsx")
          .subscribe((res) => {
            this.downloadLoading = false;
          });
      }
    });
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
        this.ShowNotification("Fx Forward restored");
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
        this.ShowNotification("Fx Forward edited");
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
        this.ShowNotification("Fx Forward deleted");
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
        this.ShowNotification("Fx Forward added");
      } else if (result == 0) {
      }
    });
  }
}
