import { Component, OnInit, ViewChild } from "@angular/core";
import * as Titles from "../../common/strings";
import { MatTableDataSource as MatTableDataSource } from "@angular/material/table";
import { MatDialog as MatDialog } from "@angular/material/dialog";
import { MatSnackBar as MatSnackBar } from "@angular/material/snack-bar";
import { PageEvent as PageEvent } from "@angular/material/paginator";
import { Bond } from "../models/bond.model";
import { BondService } from "../services/bond.service";
import { Title } from "@angular/platform-browser";
import { DetailsComponent } from "./dialogs/details/details.component";
import {
  Issuer,
  BondSubClass,
  Currency,
  ValidationStatus,
} from "../../common/models/common-models.model";
import { IssuerService } from "../../entities/services/entity.service";
import {
  CurrenciesService,
  BondSubClassService,
  ValidationStatusService,
} from "../../basic/services/basic.service";
import { BondSearchCriteria } from "../../entities/models/bond-search-criteria.model";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { AddComponent } from "./dialogs/add/add.component";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { Observable, of } from "rxjs";
import { FormControl } from "@angular/forms";
import { startWith, map, takeUntil } from "rxjs/operators";
import { SORTSTRING } from "src/app/core/common/helpers/helpers";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { ActivatedRoute } from "@angular/router";
import { BondAuditService } from "../services/audit/bond-audit.service";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_CANCELED_ELEMENT,
  NOTIFICATION_DELETED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
  NOTIFICATION_PENDING_ELEMENT,
  NOTIFICATION_RESTORED_ELEMENT,
  NOTIFICATION_VALIDATED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { CONSTS } from "src/environments/environment.consts";
import { CancelComponent } from "./dialogs/cancel/cancel.component";

@Component({
  selector: "app-bonds",
  templateUrl: "./bonds.component.html",
  styleUrls: ["./bonds.component.scss"],
})
export class BondsComponent extends PswCRUDComponent {
  issuers: Issuer[] = [];
  bondSubClasses: BondSubClass[] = [];
  currencies: Currency[] = [];
  validationStatus: ValidationStatus[] = [];

  searchCriteria: BondSearchCriteria;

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
    private _validationStatusService: ValidationStatusService,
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
      "ValidationStatus",
      "Operations",
    ];
    this.searchCriteria = new BondSearchCriteria();
    this.SEARCH_CONTRAINT = () => {
      return this.searchCriteria.isTouched();
    };
  }

  ngOnInit() {
    super.ngOnInit();
    this.getPagedList(null);
    this.fillSearchLists();
  }

  fillSearchLists() {
    this._issuerService.GetAll().subscribe((res) => {
      this.issuers = res.sort(SORTSTRING);
    });
    this._currencyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.currencies = res));
    this._validationStatusService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.validationStatus = res));
    this._bscService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.bondSubClasses = res.sort(SORTSTRING)));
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
    super.applySearchCriteria(event);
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

  selectIsin(e) {
    this.searchCriteria.Bond.Isin =(typeof e === "string")?e:null;
  }
  selectIssuer(e) {
    this.searchCriteria.Bond.IssuerID = e.ID;
  }
  
  /**
   * Details Dialog
   * @param element
   */
  Details(element: Bond) {
    super.Dialog(
      {
      element
    },
      DetailsComponent,
      (result) => {
        //
      },
      "80%",
      "80%"
    );
  }

  Validate(element: Bond) {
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
  Pending(element: Bond){
    this._bondService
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
  Audit(element: Bond) {
    super.Dialog(
      {
        project: CONSTS.REFERENTIAL_PROJECT_NAME,
        entity: "BondAudit",
        service: this._bondAuditService,
        id: element.ID,
        title: this.title,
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
  Delete(element: Bond) {
    super.Dialog(
      element,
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
  Cancel(element: Bond) {
    super.Dialog(
      {
        id: element.ID,
        service: this._bondService,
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
      "80%"
    );
  }

  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export Bonds",
        project: "referential",
        FieldGroups: [
          {
            Label: "Bonds",
            GroupName: "BondFieldsNameList",
            SubGroups: [{ Label: "Bond" }],
          },
          {
            Label: "Bonds European Options",
            GroupName: "BondEuropeanOptionsFieldsNameList",
            SubGroups: [{ Label: "BondEuropeanOption" }],
          },
          {
            Label: "Bonds Convertibility Options",
            GroupName: "BondConvertibilityOptionsFieldsNameList",
            SubGroups: [{ Label: "BondConvertibilityOption" }],
          },
          {
            Label: "Bonds Cashflows",
            GroupName: "BondCashFlowFieldsNameList",
            SubGroups: [{ Label: "BondCashFlow" }],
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
        const model = Object.assign({}, this.transformCriteria(), ...result);
        this._bondService.Download(model, "Bonds.xlsx").subscribe(
          (response) => {
            this.downloadLoading = false;
          },
          (err) => {
            this.downloadLoading = false;
            console.log(err);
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
      ValidationStatusIDList:
        this.searchCriteria.Bond.ValidationStatusID != null
          ? [this.searchCriteria.Bond.ValidationStatusID]
          : null,
    };
  }
}
