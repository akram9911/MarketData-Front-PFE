import { Component, OnInit, ViewChild } from "@angular/core";
import * as Titles from "../../common/strings";
import { MatDialog as MatDialog } from "@angular/material/dialog";
import { MatSnackBar as MatSnackBar } from "@angular/material/snack-bar";
import { PageEvent as PageEvent } from "@angular/material/paginator";
import { Equity } from "../models/equity.model";
import { EquityService } from "../services/equity.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { EquitySearchCriteria } from "../models/search/equity-search-criteria.model";
import {
  EquityClassesService,
  CurrenciesService,
  SectorsService,
  EquityTypesService,
  StockExchangeService,
  ValidationStatusService,
} from "../../basic/services/basic.service";
import {
  EntityService,
  IssuerService,
} from "../../entities/services/entity.service";
import {
  Currency,
  EquityClass,
  EquityType,
  Issuer,
  Sector,
  StockExchange,
  ValidationStatus,
} from "../../common/models/common-models.model";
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
  NOTIFICATION_CANCELED_ELEMENT,
  NOTIFICATION_DELETED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
  NOTIFICATION_PENDING_ELEMENT,
  NOTIFICATION_RESTORED_ELEMENT,
  NOTIFICATION_VALIDATED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { ActivatedRoute } from "@angular/router";
import { EquityAuditService } from "../services/audit/equity-audit.service";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { CancelComponent } from "./dialogs/cancel/cancel.component";

@Component({
  selector: "app-actions",
  templateUrl: "./actions.component.html",
  styleUrls: ["./actions.component.scss"],
})
export class ActionsComponent extends PswCRUDComponent {
  searchCriteria: EquitySearchCriteria;

  // Lists
  currencies: Currency[] = [];
  equityClasses: EquityClass[] = [];
  equityTypes: EquityType[] = [];
  issuers: Issuer[] = [];
  sectors: Sector[] = [];
  stockExchanges: StockExchange[] = [];
  validationStatus: ValidationStatus[] = [];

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
    private _validationStatusService: ValidationStatusService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.EquitiesTitle;
    this.displayedColumns = this.columns = [
      "Isin",
      "Currency.ShortName",
      "Ticker",
      "Description",
      "IntroductionDate",
      "ValidationStatus",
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
  }

  fillSearchLists() {
    this._equityClassesService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.equityClasses = res;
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
      });
    this._stockEService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.stockExchanges = res.sort(SORTSTRING);
      });
    this._validationStatusService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.validationStatus = res));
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


  selectIsin(e) {
    if (e.length != 0)
        {
          this.searchCriteria.Equity.Isin = e;
        }
        else
        {
          this.searchCriteria.Equity.Isin = null;
        }
  }
  selectIssuer(e) {
    if (e != null)
    {
      this.searchCriteria.Equity.IssuerID = e.ID;
    }
    else
    {
      this.searchCriteria.Equity.IssuerID = null;
    }
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: Equity) {
    super.Dialog(
      {
        element,
      },
      DetailsComponent,
      (result) => {},
      "80%",
      "80%"
    );
  }
  Validate(element: Equity) {
    const forValidate=true;
    super.Dialog(
      {
        element,
        forValidate,
      },
      DetailsComponent,
      (result) => {
        switch (result.status){
          case DialogResponseStatus.Success:
          this.ShowNotification(NOTIFICATION_VALIDATED_ELEMENT);
          this.getPagedList(null);
        }
      },
      "80%",
      "80%"
    );
  }
  Pending(element: Equity){
    this._equityService
    .pendingStatus(element.ID)
    .pipe(takeUntil(this._destroyed$))
    .subscribe(
      (res) => {
        this.ShowNotification(NOTIFICATION_PENDING_ELEMENT);
          this.getPagedList(null);
      },
      (err) => {
        console.log(err.message);
      }
    );
  }
  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: Equity) {
    super.Dialog(
      {
        project: "referential",
        entity: "EquityAudit",
        service: this._equityAuditService,
        id: element.ID,
        title: "Equity",
      },
      AuditComponent,
      (result) => {
        if (result  ) {
          switch (result.status){
            case DialogResponseStatus.Success:
            this.ShowNotification(NOTIFICATION_RESTORED_ELEMENT);
            this.getPagedList(null);
          }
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
        element,
      },
      EditComponent,
      (result) => {
        if (result  ) {
          switch (result.status){
            case DialogResponseStatus.Success:
            this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
            this.getPagedList(null);
          }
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
        id: element.ID,
        service: this._equityService,
      },
      DeleteComponent,
      (result) => {
        if (result  ) {
          switch (result.status){
            case DialogResponseStatus.Success:
            this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
            this.getPagedList(null);
          }
        }
      },
      "40%"
    );
  }

  Cancel(element: Equity) {
    super.Dialog(
      {
        id: element.ID,
        service: this._equityService,
      },
      CancelComponent,
      (result) => {
        if (result  ) {
          switch (result.status){
            case DialogResponseStatus.Success:
            this.ShowNotification(NOTIFICATION_CANCELED_ELEMENT);
            this.getPagedList(null);
          }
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
        if (result  ) {
          switch (result.status){
            case DialogResponseStatus.Success:
            this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
            this.getPagedList(null);
          }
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
        project: "referential",
        FieldGroups: [
          {
            Label: "Equities",
            GroupName: "EquityFieldsNameList",
            SubGroups: [{ Label: "Equity" }],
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
        const model = Object.assign({}, this.transformCriteria(), ...result);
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
      ValidationStatusIDList:
        this.searchCriteria.Equity.ValidationStatusID != null
          ? [this.searchCriteria.Equity.ValidationStatusID]
          : null,
    };
  }
}
