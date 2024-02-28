import { Component, OnInit } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { SHORTDATE } from "src/app/core/common";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { CONSTS } from "src/environments/environment.consts";
import { Currency, CurrencyMap } from "../../common/enums/currency.enum";
import { DiscountedExchangeRateService } from "../services/discounted-exchange-rate.service";

@Component({
  selector: "app-discounted-exchange-rate",
  templateUrl: "./discounted-exchange-rate.component.html",
  styleUrls: ["./discounted-exchange-rate.component.scss"],
})
export class DiscountedExchangeRateComponent extends PswCRUDComponent {
  // Currency Selections
  CC1: Currency;
  CC2: Currency;
  currencies = Currency;
  currenciesMap = CurrencyMap;
  COMBOS = [
    {
      CC1: Currency.EUR,
      CC2: Currency.MAD,
    },
    {
      CC1: Currency.USD,
      CC2: Currency.MAD,
    },
    {
      CC1: Currency.GBP,
      CC2: Currency.MAD,
    },
    {
      CC1: Currency.JPY,
      CC2: Currency.MAD,
    },
    {
      CC1: Currency.AED,
      CC2: Currency.MAD,
    },
    { CC1: Currency.CAD, CC2: Currency.MAD },
    { CC1: Currency.CHF, CC2: Currency.MAD },
    { CC1: Currency.KWD, CC2: Currency.MAD },
    { CC1: Currency.DKK, CC2: Currency.MAD },
    { CC1: Currency.NOK, CC2: Currency.MAD },
    { CC1: Currency.SAR, CC2: Currency.MAD },
    { CC1: Currency.TND, CC2: Currency.MAD },
    {
      CC1: Currency.EUR,
      CC2: Currency.USD,
    },
    {
      CC1: Currency.USD,
      CC2: Currency.JPY,
    },
    {
      CC1: Currency.USD,
      CC2: Currency.AED,
    },
    {
      CC1: Currency.USD,
      CC2: Currency.GBP,
    },
    { CC1: Currency.USD, CC2: Currency.CAD },
    { CC1: Currency.USD, CC2: Currency.CHF },
    { CC1: Currency.USD, CC2: Currency.KWD },
    { CC1: Currency.USD, CC2: Currency.DKK },
    { CC1: Currency.USD, CC2: Currency.NOK },
    { CC1: Currency.USD, CC2: Currency.SAR },
    { CC1: Currency.USD, CC2: Currency.TND },
  ];
  currencyCombo;

  searchCriteria: any;

  sortFunction = (a, b) => {
    return a.TradeDate > b.TradeDate ? 1 : -1;
  };

  public chartOptions: Partial<ApexChartOptions>;

  advancedSearch = false;
  /**
   * Fx Forward Component constructor
   * @param _fxforwardService
   * @param titleService
   */
  constructor(
    private discountedExchangeRateService: DiscountedExchangeRateService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Discounted Exchange Rates";
    this.displayedColumns = this.columns = ["Rate", "TradeDate", "ValueDate"];
    this.searchCriteria = {
      TradeDateStart: null,
      TradeDateEnd: null,
      Currency1: Currency.EUR,
      Currency2: Currency.USD,
      pageNo: 1,
      pageSize: 25,
    };
    this.expanded = true;
    this.SEARCH_CONTRAINT = () => {
      if (this.advancedSearch) {
        return (
          this.searchCriteria.tradeDateEnd != null ||
          this.searchCriteria.tradeDateStart != null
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
  }

  getPagedList(event?: PageEvent) {
    super.getPagedList(event);
    this.discountedExchangeRateService
      .GetPagedList(
        this.pageIndex(),
        this.pageSize,
        this.currencyCombo.CC1,
        this.currencyCombo.CC2
      )
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body.sort(this.sortFunction);

          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(
            response.headers,
            this.discountedExchangeRateService
          );
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  applySearchCriteria(event?: PageEvent, firstCallIndex = null) {
    super.applySearchCriteria(event, firstCallIndex);
    this.searchCriteria.pageSize = this.pageSize;
    this.searchCriteria.pageNo = this.pageIndex();
    this.searchCriteria.Currency1 = this.currencyCombo.CC1;
    this.searchCriteria.Currency2 = this.currencyCombo.CC2;
    this.discountedExchangeRateService.Search(this.searchCriteria).subscribe(
      (response) => {
        this.isEmptyResults = false;
        this.listData.data = response.body.sort(this.sortFunction);
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.updateLength(response.headers, this.discountedExchangeRateService);
      },
      (err) => {
        this.listData.data = [];
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
  }

  updateDates(ev) {
    this.searchCriteria.TradeDateStart = this.searchCriteria.TradeDateEnd =
      SHORTDATE(ev.value);
  }

  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export DiscountedExchangeRates",
        project: CONSTS.PRICING_PROJECT_NAME,
        FieldGroups: [
          {
            Label: "DiscountedExchangeRate",
            GroupName: "DiscountedExchangeRateFieldsNameList",
            SubGroups: [{ Label: "DiscountedExchangeRate" }],
          },
        ],
      },
      width: "60%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.downloadLoading = true;
        const model = Object.assign({}, this.searchCriteria, ...result);
        this.discountedExchangeRateService
          .Download(model, "DiscountedExchangeRates.xlsx")
          .subscribe((res) => {
            this.downloadLoading = false;
          });
      }
    });
  }
}
