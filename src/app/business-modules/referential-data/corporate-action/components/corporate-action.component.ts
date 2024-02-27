import { Component } from "@angular/core";
import { CorporateAction } from "../models/corporate-action.model";
import { CorporateActionService } from "../services/corporate-action.service";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import * as Titles from "../../common/strings";
import { DetailsComponent } from "./dialogs/details/details.component";
import { CorporateActionSearchCriteria } from "../models/search/corporate-action-search-criteria.model";
import {
  CurrenciesService,
  CorpActionTypesService,
  SwiftCodesService,
} from "../../basic/services/basic.service";
import {
  Currency,
  SwiftCode,
  CorpActionType,
} from "../../common/models/common-models.model";
import { AddComponent } from "./dialogs/add/add.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { SORTSTRING } from "src/app/core/common/helpers/helpers";
import { UntypedFormControl } from "@angular/forms";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { takeUntil } from "rxjs/operators";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { ActivatedRoute } from "@angular/router";
import { CorporateActionAuditService } from "../services/audit/corporate-action-audit.service";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_DELETED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
  NOTIFICATION_RESTORED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { CONSTS } from "src/environments/environment.consts";

@Component({
  selector: "app-corporate-action",
  templateUrl: "./corporate-action.component.html",
  styleUrls: ["./corporate-action.component.scss"],
})
export class CorporateActionComponent extends PswCRUDComponent {
  // Search
  searchCriteria: CorporateActionSearchCriteria;
  currencies: Currency[] = [];
  swiftCodes: SwiftCode[] = [];
  corpActionTypes: CorpActionType[] = [];

  searchIsinControl = new UntypedFormControl("");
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
    private _ostAuditService: CorporateActionAuditService,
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
    this.searchCriteria.CorporateAction.UnderlyingSecurityIsin =
      this.searchIsinControl.value;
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

  selectIsin(e , prop) {
    this.searchCriteria.CorporateAction[prop] = e
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: CorporateAction) {
    super.Dialog(
      element,
      DetailsComponent,
      (result) => {
        //
      },
      "90%"
    );
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: CorporateAction) {
    super.Dialog(
      {
        project : CONSTS.REFERENTIAL_PROJECT_NAME,
        entity : 'CorporateActionAudit',
        service: this._ostAuditService,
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
          // this.ShowNotification(result.message)
        }
      },
      "90%"
    );
  }

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: CorporateAction) {
    super.Dialog(
      element,
      EditComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "80%"
    );
  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: CorporateAction) {
    super.Dialog(
      {
        id: element.ID,
        service: this._ostService,
      },
      DeleteComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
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
          // this.ShowNotification(result.message)
        }
      },
      "80%"
    );
  }

  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export Corporate Actions",
        project : 'referential',
        FieldGroups: [
          {
            Label: "Corporate Actions",
            GroupName: "CorporateActionFieldsNameList",
            SubGroups: [{Label : "CorporateAction"}],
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
        const model = Object.assign({}, this.transformCriteria(), ...result);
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
