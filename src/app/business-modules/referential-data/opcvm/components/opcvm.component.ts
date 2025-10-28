import { Component, OnInit } from "@angular/core";
import { MatDialog as MatDialog } from "@angular/material/dialog";
import { MatSnackBar as MatSnackBar } from "@angular/material/snack-bar";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import {
  CurrenciesService,
  ValidationStatusService,
} from "../../basic/services/basic.service";
import { IssuerService } from "../../entities/services/entity.service";
import { OpcvmAuditService } from "../services/audit/opcvm-audit.service";
import { OpcvmService } from "../services/opcvm.service";
import * as Titles from "../../common/strings";
import {
  Currency,
  Issuer,
  ValidationStatus,
} from "../../common/models/common-models.model";
import { PageEvent as PageEvent } from "@angular/material/paginator";
import { SORTSTRING } from "src/app/core/common/helpers/helpers";
import { takeUntil } from "rxjs/operators";
import { OpcvmSearchCriteria } from "../models/opcvm-search-criteria.model";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { Opcvm } from "../models/opcvm.model";
import { AddComponent } from "./dialogs/add/add.component";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { NOTIFICATION_ADDED_ELEMENT, NOTIFICATION_CANCELED_ELEMENT, NOTIFICATION_DELETED_ELEMENT, NOTIFICATION_EDITED_ELEMENT, NOTIFICATION_PENDING_ELEMENT, NOTIFICATION_RESTORED_ELEMENT, NOTIFICATION_VALIDATED_ELEMENT } from "src/app/core/ui/helpers/notification-messages";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DetailsComponent } from "./dialogs/details/details.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { CONSTS } from "src/environments/environment.consts";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { CancelComponent } from "./dialogs/cancel/cancel.component";

@Component({
  selector: "app-opcvm",
  templateUrl: "./opcvm.component.html",
  styleUrls: ["./opcvm.component.scss"],
})
export class OpcvmComponent extends PswCRUDComponent {
  issuers: Issuer[] = [];
  currencies: Currency[] = [];
  validationStatus: ValidationStatus[] = [];
  searchCriteria: OpcvmSearchCriteria;
  searchForm: UntypedFormGroup;

  /**
   *  Opcvm Component Constructor
   * @param _bondService
   * @param titleService
   * @param dialog
   * @param snackBarNotification
   */
  constructor(
    private _opcvmService: OpcvmService,
    private _opcvmAuditService: OpcvmAuditService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _issuerService: IssuerService,
    private _currencyService: CurrenciesService,
    private _validationStatusService: ValidationStatusService,
    private _sss: SidebarStateService,
    route: ActivatedRoute,
    private fb: UntypedFormBuilder
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.OpcvmTitle;
    this.displayedColumns = this.columns = [
      "Isin",
      "Name",
      "Issuer.ShortName",
      "ValidationStatus",
      "Operations",
    ];
    this.searchCriteria = new OpcvmSearchCriteria();
    this.SEARCH_CONTRAINT = () => {
      return this.searchCriteria.isTouched();
    };
  }

  ngOnInit() {
    super.ngOnInit();
    this.getPagedList(null);
    this.fillSearchLists();
  }

  private fillSearchLists() {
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
  }

  /**
   * Get paginated result set of OPCVMs.
   * @param event
   */
  public getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._opcvmService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._opcvmService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  public applySearchCriteria(event?: PageEvent) {
    super.applySearchCriteria(event);
    if(this.searchCriteria.isTouched()){
      this._opcvmService
      .Search(this.searchCriteria, this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.listData.data = res.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(res.headers, this._opcvmService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    }else{
      this.getPagedList();
    }

  }

  selectIsin(e) {
    if (e.length != 0)
        {
          this.searchCriteria.Opcvm.Isin = e;
        }
        else
        {
          this.searchCriteria.Opcvm.Isin = null;
        }
  } 
  selectIssuer(e) {
    if (e != null)
    {
      this.searchCriteria.Opcvm.IssuerID = e.ID;
    }
    else
    {
      this.searchCriteria.Opcvm.IssuerID = null;
    }

  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: Opcvm) {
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

  Validate(element: Opcvm) {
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

  Pending(element: Opcvm){
    this._opcvmService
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
  Audit(element: Opcvm) {
     super.Dialog(
      {
        project: CONSTS.REFERENTIAL_PROJECT_NAME,
        entity: "OpcvmAudit",
        service: this._opcvmAuditService,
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
  Edit(element: Opcvm) {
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
  Delete(element: Opcvm) {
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
  Cancel(element: Opcvm) {
    super.Dialog(
      {
        id: element.ID,
        service: this._opcvmService,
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
        if (result) {
          switch (result.status) {
            case DialogResponseStatus.Success:
              this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
              this.getPagedList(null);
          }
        }
      },
      "80%"
    );
  }

  transformCriteria() {
    return {
      Isin: this.searchCriteria.Opcvm.Isin,
      CurrencyId : this.searchCriteria.Opcvm.CurrencyID,
      IssuerId : this.searchCriteria.Opcvm.IssuerID,
      ValidationStatus: this.searchCriteria.Opcvm.ValidationStatusID,
    };
  }

  Export() {
     const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export Opcvms",
        project: "referential",
        FieldGroups: [
          {
            Label: "Opcvms",
            GroupName: "OpcvmFieldsNameList",
            SubGroups: [{ Label: "Opcvm" }],
          }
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
        this._opcvmService.Download(model, "Opcvms.xlsx").subscribe(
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

  
}
