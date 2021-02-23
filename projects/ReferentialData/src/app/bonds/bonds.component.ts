import { Component, OnInit, ViewChild } from "@angular/core";
import * as Titles from "../../../../../src/app/core/common/strings";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
import { Bond } from "./models/bond.model";
import { ExportType } from "mat-table-exporter";
import { BondService } from "./services/bond.service";
import { Title } from "@angular/platform-browser";
import { HttpHeaders } from "@angular/common/http";
import { DetailsComponent } from "./dialogs/details/details.component";
import {
  Issuer,
  BondSubClass,
  Currency,
} from "../common/models/common-models.model";
import {
  EntityService,
  IssuerService,
} from "../entities/services/entity.service";
import {
  CurrenciesService,
  BondSubClassService,
} from "../basic/services/basic.service";
import { BondSearchCriteria } from "../entities/models/bond-search-criteria.model";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { AddComponent } from "./dialogs/add/add.component";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { Observable, of } from "rxjs";
import { FormControl } from "@angular/forms";
import { startWith, map, takeUntil } from "rxjs/operators";
import { SORTSTRING } from "src/app/core/common/helpers/helpers";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import {
  BONDCASHFLOW_FIELDNAMES,
  BONDCONVERTIBILITYOPTIONS_FIELDNAMES,
  BONDEUROPEANOPTIONS_FIELDNAMES,
  BONDS_FIELDNAMES,
} from "../common/fieldnames";
import { ActivatedRoute } from "@angular/router";
import { BondAuditService } from "./services/audit/bond-audit.service";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { NOTIFICATION_ADDED_ELEMENT, NOTIFICATION_DELETED_ELEMENT, NOTIFICATION_EDITED_ELEMENT, NOTIFICATION_RESTORED_ELEMENT } from "src/app/core/ui/helpers/notification-messages";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";

@Component({
  selector: "app-bonds",
  templateUrl: "./bonds.component.html",
  styleUrls: ["./bonds.component.scss"],
})
export class BondsComponent extends BasicCRUDComponent {
  issuers: Issuer[] = [];
  bondSubClasses: BondSubClass[] = [];
  currencies: Currency[] = [];

  searchCriteria: BondSearchCriteria;

  searchIssuerControl = new FormControl("");
  filteredIssuers: Observable<Issuer[]>;

  searchIsinControl = new FormControl("");
  isins: string[];

  /**
   *  Bonds Component Constructor
   * @param _bondService
   * @param titleService
   * @param dialog
   * @param snackBarNotification
   */
  constructor(
    private _bondService: BondService,
    private _bondAuditService: BondAuditService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _issuerService: IssuerService,
    private _currencyService: CurrenciesService,
    private _bscService: BondSubClassService,
    private _sss: SidebarStateService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.BondsTitle;
    this.displayedColumns = this.columns = [
      "Isin",
      "Name",
      "Issuer.ShortName",
      "CouponRate",
      "MaturityDate",
      "IsValid",
      "Operations",
    ];
    this.searchCriteria = new BondSearchCriteria();
    this.SEARCH_CONTRAINT = () => {
      return this.searchCriteria.isTouched()
    };
  }

  ngOnInit() {
    super.ngOnInit();
    this.getPagedList(null);
    this.fillSearchLists();
    this.searchIsinControl.valueChanges.subscribe((v) => {
      this._bondService.AutoCompleteISIN(v).subscribe((res) => {
        this.isins = res;
      });
    });
  }

  fillSearchLists() {
    this._issuerService.GetAll().subscribe((res) => {
      this.issuers = res.sort(SORTSTRING);
      this.filteredIssuers = this.searchIssuerControl.valueChanges.pipe(
        startWith(""),
        map((value) => this._filterIssuers(value))
      );
    });
    this._currencyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.currencies = res));
    this._bscService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.bondSubClasses = res.sort(SORTSTRING)));
    this._bondService
      .AutoCompleteISIN("")
      .subscribe((res) => (this.isins = res));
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
    this._bondService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._bondService);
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
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this.isLoadingResults = true;
    this.searchCriteria.Bond.IssuerID = this.searchIssuerControl.value.ID;
    this.searchCriteria.Bond.Isin = this.searchIsinControl.value;
    this._bondService
      .Search(this.searchCriteria, this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.listData.data = res.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(res.headers, this._bondService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
  }

  private _filterIssuers(value: string): Issuer[] {
    if (typeof value == "string") {
      const filterValue = value.toLowerCase();
      return this.issuers.filter((x) =>
        x.ShortName.toLowerCase().includes(filterValue)
      );
    }
  }

  resetIssuers() {
    this.searchIssuerControl.patchValue("");
  }
  displayFn(e: Issuer): string | undefined {
    return e.ShortName;
  }

  private _filterIsins(value: string) {
    const filterValue = value.toLowerCase();
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: Bond) {
    super.Dialog(
      element,
      DetailsComponent,
      (result) => {
        //
      },
      "80%",
      "80%"
    );
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: Bond) {
    super.Dialog(
      {
        allColumns: this.auditLabels,
        initialColumns: this.auditLabels.slice(0, 6),
        service: this._bondAuditService,
        id: element.ID,
        title: this.title,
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
      "90%"
    );
  }

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: Bond) {
    super.Dialog(
      element,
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
  Delete(element: Bond) {
    super.Dialog(
      element,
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
      "80%"
    );
  }

  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export Bonds",
        FieldGroups: [
          {
            Label: "Bonds",
            GroupName: "BondFieldsNameList",
            SubGroups: this.groupLabels("Bond"),
          },
          {
            Label: "Bonds European Options",
            GroupName: "BondEuropeanOptionsFieldsNameList",
            SubGroups: this.groupLabels("BondEuropeanOption"),
          },
          {
            Label: "Bonds Convertibility Options",
            GroupName: "BondConvertibilityOptionsFieldsNameList",
            SubGroups: this.groupLabels("BondConvertibilityOption"),
          },
          {
            Label: "Bonds Cashflows",
            GroupName: "BondCashFlowFieldsNameList",
            SubGroups: this.groupLabels("BondCashFlow"),
          },
        ],
      },
      width: "70%",
      autoFocus: false,
      maxHeight: "90vh",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.downloadLoading = true;
        let model = Object.assign({}, this.transformCriteria(), ...result);
        this._bondService.Download(model, "Bonds.xlsx").subscribe(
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
      StartMaturityDate: this.searchCriteria.StartMaturityDate,
      EndMaturityDate: this.searchCriteria.EndMaturityDate,
      IsFloating: this.searchCriteria.IsFloating,
      IsCallable: this.searchCriteria.IsCallable,
      IsPuttable: this.searchCriteria.IsPuttable,
      IsPerpetual: this.searchCriteria.IsPerpetual,
      IsConvertible: this.searchCriteria.IsConvertible,
      IsValid: this.searchCriteria.IsValid,
      BondIsins:
        this.searchCriteria.Bond.Isin != null
          ? [this.searchCriteria.Bond.Isin]
          : null,
      CurrencyIDList:
        this.searchCriteria.Bond.CurrencyID != null
          ? [this.searchCriteria.Bond.CurrencyID]
          : null,
      BondSubClassIDList:
        this.searchCriteria.Bond.BondSubClassID != null
          ? [this.searchCriteria.Bond.BondSubClassID]
          : null,
      IssuerIDList:
        this.searchCriteria.Bond.IssuerID != null
          ? [this.searchCriteria.Bond.IssuerID]
          : null,
    };
  }
}
