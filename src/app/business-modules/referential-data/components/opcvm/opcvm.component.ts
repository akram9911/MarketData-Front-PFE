import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import {
  BondSubClassService,
  CurrenciesService,
} from "../basic/services/basic.service";
import { IssuerService } from "../entities/services/entity.service";
import { OpcvmAuditService } from "./services/audit/opcvm-audit.service";
import { OpcvmService } from "./services/opcvm.service";
import * as Titles from "../common/strings";
import {
  BondSubClass,
  Currency,
  Issuer,
} from "../common/models/common-models.model";
import { BondSearchCriteria } from "../entities/models/bond-search-criteria.model";
import { PageEvent } from "@angular/material/paginator";
import { SORTSTRING } from "src/app/core/common/helpers/helpers";
import { takeUntil } from "rxjs/operators";
import { OpcvmSearchCriteria } from "./models/opcvm-search-criteria.model";
import { FormBuilder, FormGroup } from "@angular/forms";
import { Opcvm } from "./models/opcvm.model";
import { AddComponent } from "./dialogs/add/add.component";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { NOTIFICATION_ADDED_ELEMENT, NOTIFICATION_DELETED_ELEMENT, NOTIFICATION_EDITED_ELEMENT, NOTIFICATION_RESTORED_ELEMENT } from "src/app/core/ui/helpers/notification-messages";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DetailsComponent } from "./dialogs/details/details.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { CONSTS } from "src/environments/environment.consts";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";

@Component({
  selector: "app-opcvm",
  templateUrl: "./opcvm.component.html",
  styleUrls: ["./opcvm.component.scss"],
})
export class OpcvmComponent extends PswCRUDComponent {
  issuers: Issuer[] = [];
  bondSubClasses: BondSubClass[] = [];
  currencies: Currency[] = [];
  searchCriteria: OpcvmSearchCriteria;
  searchForm: FormGroup;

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
    private _bscService: BondSubClassService,
    private _sss: SidebarStateService,
    route: ActivatedRoute,
    private fb: FormBuilder
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.OpcvmTitle;
    this.displayedColumns = this.columns = [
      "Isin",
      "Name",
      "Issuer.ShortName",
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
    this._bscService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => (this.bondSubClasses = res.sort(SORTSTRING)));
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
    this.searchCriteria.Isin = e;
  }
  selectIssuer(e) {
    this.searchCriteria.IssuerID = e.ID;
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: Opcvm) {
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

  Export() {
    /* const dialogRef = this.dialog.open(ExportDialogComponent, {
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
    }); */
  }
}
