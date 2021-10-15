import { Component, OnInit, ViewChild } from "@angular/core";
import * as Titles from "../common/strings";
import { MatDialog } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { PageEvent } from "@angular/material/paginator";
import { Equity } from "./models/equity.model";
import { EquityService } from "./services/equity.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { EquitySearchCriteria } from "./models/search/equity-search-criteria.model";
import {
  EquityClassesService,
  CurrenciesService,
  SectorsService,
  EquityTypesService,
  StockExchangeService,
} from "../basic/services/basic.service";
import {
  EntityService,
  IssuerService,
} from "../entities/services/entity.service";
import {
  Currency,
  EquityClass,
  EquityType,
  Issuer,
  Sector,
  StockExchange,
} from "../common/models/common-models.model";
import { AddComponent } from "./dialogs/add/add.component";
import { DetailsComponent } from "./dialogs/details/details.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { FormControl } from "@angular/forms";
import { Observable, of } from "rxjs";
import { startWith, map, takeUntil } from "rxjs/operators";
import { SORTSTRING } from "src/app/core/common/helpers/helpers";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_DELETED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
  NOTIFICATION_RESTORED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { ActivatedRoute } from "@angular/router";
import { EquityAuditService } from "./services/audit/equity-audit.service";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";

@Component({
  selector: "app-actions",
  templateUrl: "./actions.component.html",
  styleUrls: ["./actions.component.scss"],
})
export class ActionsComponent extends PswCRUDComponent {
  searchCriteria: EquitySearchCriteria;

  //Lists
  currencies: Currency[] = [];
  equityClasses: EquityClass[] = [];
  equityTypes: EquityType[] = [];
  issuers: Issuer[] = [];
  sectors: Sector[] = [];
  stockExchanges: StockExchange[] = [];

  //AutoComplete props
  //Isin autocomplete form control
  searchIsinControl = new FormControl("");
  //filtered isins returned by api
  isins: string[];

  //Issuers form control
  searchIssuerControl = new FormControl("");
  filteredIssuers: Observable<Issuer[]>;

  /**
   *  Equity Component Constructor
   * @param _bondService
   * @param titleService
   * @param dialog
   * @param snackBarNotification
   */
  constructor(
    private _equityService: EquityService,
    private _equityAuditService: EquityAuditService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    private _equityClassesService: EquityClassesService,
    private _currencyService: CurrenciesService,
    private _sectorService: SectorsService,
    private _equityTypeService: EquityTypesService,
    private _issuerService: IssuerService,
    private _stockEService: StockExchangeService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.EquitiesTitle;
    this.displayedColumns = this.columns = [
      "Isin",
      "Currency.ShortName",
      "Ticker",
      "Description",
      "Issuer.ShortName",
      "EquityType.ShortName",
      "IntroductionDate",
      "Operations",
    ];
    this.searchCriteria = new EquitySearchCriteria();
    this.SEARCH_CONTRAINT = () => {
      return this.searchCriteria.isTouched();
    };
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.getPagedList(null);
    this.fillSearchLists();
    this.searchIsinControl.valueChanges.subscribe((v) => {
      this._equityService.AutoCompleteISIN(v).subscribe((res) => {
        this.isins = res;
      });
    });
  }

  fillSearchLists() {
    this._equityClassesService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.equityClasses = res;
      });
    this._equityService
      .AutoCompleteISIN("")
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.isins = res;
      });

    this._currencyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.currencies = res;
      });

    this._equityTypeService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.equityTypes = res;
      });
    this._sectorService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.sectors = res.sort(SORTSTRING);
      });
    this._issuerService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.issuers = res.sort(SORTSTRING);
        this.filteredIssuers = this.searchIssuerControl.valueChanges.pipe(
          startWith(""),
          map((value) => this._filterIssuers(value))
        );
      });
    this._stockEService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.stockExchanges = res.sort(SORTSTRING);
      });
  }

  /**
   * Get paginated result set of BAM Curve.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._equityService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._equityService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  applySearchCriteria(event?: PageEvent) {
    super.applySearchCriteria(event);
    this.searchCriteria.Equity.IssuerID = this.searchIssuerControl.value.ID;
    this.searchCriteria.Equity.Isin = this.searchIsinControl.value;
    this._equityService
      .Search(this.searchCriteria, this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.listData.data = res.body;
          this.isLoadingResults = false;
          this.updateLength(res.headers, this._equityService);
        },
        (err) => {
          this.isEmptyResults = true;
          this.listData.data = [];
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  private _filterIssuers(value: string): Issuer[] {
    const filterValue = value.toString().toLowerCase();
    return this.issuers.filter((x) =>
      x.ShortName.toLowerCase().includes(filterValue)
    );
  }
  resetIssuers() {
    this.searchIssuerControl.patchValue("");
  }
  displayFn(e: Issuer): string | undefined {
    return e.ShortName;
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: Equity) {
    super.Dialog(
      {
        element: element,
      },
      DetailsComponent,
      (result) => {},
      "80%",
      "80%"
    );
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: Equity) {
    super.Dialog(
      {
        allColumns: this.auditLabels,
        initialColumns: this.auditLabels.slice(0, 6),
        service: this._equityAuditService,
        id: element.ID,
        title: "Equity",
      },
      AuditComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_RESTORED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "80%"
    );
  }

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: Equity) {
    super.Dialog(
      {
        element: element,
      },
      EditComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "80%",
      "80%"
    );
  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: Equity) {
    super.Dialog(
      {
        id : element.ID,
        service: this._equityService,
      },
      DeleteComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  /**
   * Add Dialog
   */
  Add() {
    super.Dialog(
      {},
      AddComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "80%",
      "80%"
    );
  }

  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export Equities",
        FieldGroups: [
          {
            Label: "Equities",
            GroupName: "EquityFieldsNameList",
            SubGroups: this.groupLabels("Equity"),
          },
        ],
      },
      width: "60%",
      autoFocus: false,
      maxHeight: "90vh",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.downloadLoading = true;
        let model = Object.assign({}, this.transformCriteria(), ...result);
        this._equityService.Download(model, "Equities.xlsx").subscribe(
          (response) => {
            this.downloadLoading = false;
          },
          (err) => {
            this.snackBarNotification.open(err.Message);
          }
        );
      }
    });
  }

  transformCriteria() {
    return {
      Equity: {
        Ticker: this.searchCriteria.Equity.Ticker,
        Description: this.searchCriteria.Equity.Description,
      },
      StartIntroductionDate: this.searchCriteria.StartIntroductionDate,
      EndIntroductionDate: this.searchCriteria.EndIntroductionDate,
      IsDelisted: this.searchCriteria.IsDelisted,
      Quotation: this.searchCriteria.Quotation,
      EquityClassIDList:
        this.searchCriteria.Equity.EquityClassID != null
          ? [this.searchCriteria.Equity.EquityClassID]
          : null,
      EquityTypeIDList:
        this.searchCriteria.Equity.EquityTypeID != null
          ? [this.searchCriteria.Equity.EquityTypeID]
          : null,
      CurrencyIDList:
        this.searchCriteria.Equity.CurrencyID != null
          ? [this.searchCriteria.Equity.CurrencyID]
          : null,
      SectorIDList:
        this.searchCriteria.Equity.SectorID != null
          ? [this.searchCriteria.Equity.SectorID]
          : null,
      StockExchangeIDList:
        this.searchCriteria.Equity.StockExchangeID != null
          ? [this.searchCriteria.Equity.StockExchangeID]
          : null,
      EquityIsins:
        this.searchCriteria.Equity.Isin != null
          ? [this.searchCriteria.Equity.Isin]
          : null,
    };
  }
}
