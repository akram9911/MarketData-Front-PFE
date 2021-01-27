import { Component, OnInit, ViewChild } from "@angular/core";
import { CorporateAction } from "./models/corporate-action.model";
import { HttpHeaders } from "@angular/common/http";
import {
  MatTableDataSource,
  MatDialog,
  MatSnackBar,
  PageEvent,
  MatSort,
  MatPaginator,
} from "@angular/material";
import { CorporateActionService } from "./services/corporate-action.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { ExportType } from "mat-table-exporter";
import * as Titles from "src/app/core/common/strings";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { DetailsComponent } from "./dialogs/details/details.component";
import { CorporateActionSearchCriteria } from "./models/search/corporate-action-search-criteria.model";
import {
  CurrenciesService,
  CorpActionTypesService,
  SwiftCodesService,
} from "../basic/services/basic.service";
import {
  Currency,
  SwiftCode,
  CorpActionType,
} from "../common/models/common-models.model";
import { AddComponent } from "./dialogs/add/add.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { SORTSTRING } from "src/app/core/common/helpers/helpers";
import { FormControl } from "@angular/forms";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { takeUntil } from "rxjs/operators";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { OST_FIELDNAMES } from "../common/fieldnames";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-corporate-action",
  templateUrl: "./corporate-action.component.html",
  styleUrls: ["./corporate-action.component.scss"],
})
export class CorporateActionComponent extends BasicCRUDComponent {
  //Search
  searchCriteria: CorporateActionSearchCriteria;
  currencies: Currency[] = [];
  swiftCodes: SwiftCode[] = [];
  corpActionTypes: CorpActionType[] = [];

  searchIsinControl = new FormControl("");
  isins: string[];

  /**
   *  Equity Component Constructor
   * @param _bondService
   * @param titleService
   * @param dialog
   * @param snackBarNotification
   */
  constructor(
    private _ostService: CorporateActionService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    private _currencyService: CurrenciesService,
    private _corpActionTypeService: CorpActionTypesService,
    private _swiftCodeService: SwiftCodesService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.CorporateActionsTitle;
    this.displayedColumns = this.columns = [
      "SwiftCode.ShortName",
      "CorpActionType.ShortName",
      "Currency.ShortName",
      "UnderlyingSecurityIsin",
      "ExDate",
      "RecordDate",
      "PaymentDate",
      "Price",
      "Operations",
    ];
    this.searchCriteria = new CorporateActionSearchCriteria();
    this.SEARCH_CONTRAINT = () => {
      return this.searchCriteria.isTouched();
    };
  }

  ngOnInit() {
    super.ngOnInit();
    this.getPagedList(null);
    this.fillSearchLists();
    this._sss.setIsNavDisabled(false);
    this.searchIsinControl.valueChanges.subscribe((v) => {
      this._ostService.AutoCompleteISIN(v).subscribe((res) => {
        this.isins = res;
      });
    });
  }

  fillSearchLists() {
    this._currencyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.currencies = res;
      });
    this._corpActionTypeService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.corpActionTypes = res;
      });
    this._swiftCodeService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.swiftCodes = res.sort(SORTSTRING);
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
    this._ostService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._ostService);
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
    this.searchCriteria.CorporateAction.UnderlyingSecurityIsin = this.searchIsinControl.value;
    this._ostService
      .Search(this.searchCriteria, this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.listData.data = res.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(res.headers, this._ostService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: CorporateAction) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: element,
      width: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: CorporateAction) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: element,
      width: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: CorporateAction) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: element,
      width: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: CorporateAction) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: element,
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  /**
   * Add Dialog
   */
  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      width: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export Corporate Actions",
        FieldGroups: [
          {
            Label: "Corporate Actions",
            GroupName: "CorporateActionFieldsNameList",
            SubGroups:  this.groupLabels("CorporateAction"),
          },
        ],
      },
      width: "80%",
      autoFocus: false,
      maxHeight: "90vh",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.downloadLoading = true;
        let model = Object.assign({}, this.transformCriteria(), ...result);
        this._ostService.Download(model, "CorporateActions.xlsx").subscribe(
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
      StartRecordDate: this.searchCriteria.StartRecordDate,
      EndRecordDate: this.searchCriteria.EndRecordDate,
      StartExDate: this.searchCriteria.StartExDate,
      EndExDate: this.searchCriteria.EndExDate,
      StartPaymentDate: this.searchCriteria.StartPaymentDate,
      EndPaymentDate: this.searchCriteria.EndPaymentDate,
      UnderlyingSecurityIsinList:
        this.searchCriteria.CorporateAction.UnderlyingSecurityIsin != null
          ? [this.searchCriteria.CorporateAction.UnderlyingSecurityIsin]
          : null,
      NewIsinList:
        this.searchCriteria.CorporateAction.NewIsin != null
          ? [this.searchCriteria.CorporateAction.NewIsin]
          : null,
      CurrencyIDList:
        this.searchCriteria.CorporateAction.CurrencyID != null
          ? [this.searchCriteria.CorporateAction.CurrencyID]
          : null,
      SwiftCodeIDList:
        this.searchCriteria.CorporateAction.SwiftCodeID != null
          ? [this.searchCriteria.CorporateAction.SwiftCodeID]
          : null,
      CorpActionTypeIDList:
        this.searchCriteria.CorporateAction.CorpActionTypeID != null
          ? [this.searchCriteria.CorporateAction.CorpActionTypeID]
          : null,
    };
  }
}
