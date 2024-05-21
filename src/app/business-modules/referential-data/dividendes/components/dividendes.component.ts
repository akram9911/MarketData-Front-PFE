import { Component } from '@angular/core';
import { DividendeService } from '../services/dividende.service';
import { DividendeAuditService } from '../services/audit/dividende-audit.service';
import * as Titles from "../../common/strings";
import { Title } from '@angular/platform-browser';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { ActivatedRoute } from '@angular/router';
import { PswCRUDComponent } from 'src/app/core/ui/components/psw-crud/psw-crud.component';
import { AddComponent } from './dialogs/add/add.component';
import { DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { NOTIFICATION_ADDED_ELEMENT, NOTIFICATION_CANCELED_ELEMENT, NOTIFICATION_DELETED_ELEMENT, NOTIFICATION_EDITED_ELEMENT, NOTIFICATION_RESTORED_ELEMENT, NOTIFICATION_VALIDATED_ELEMENT } from 'src/app/core/ui/helpers/notification-messages';
import { PageEvent } from '@angular/material/paginator';
import { takeUntil } from 'rxjs/operators';
import { Dividende } from '../models/dividende.model';
import { DividendeSearchCriteria } from '../models/search/dividende-search-criteria.model';
import { AssetClass, Currency, Issuer, StockExchange } from '../../common/models/common-models.model';
import { AssetClassesService, CurrenciesService, StockExchangeService } from '../../basic/services/basic.service';
import { IssuerService } from '../../entities/services/entity.service';
import { SORTSTRING } from 'src/app/core/common';
import { EditComponent } from './dialogs/edit/edit.component';
import { DetailsComponent } from './dialogs/details/details.component';
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { ExportDialogComponent } from 'src/app/core/ui/components/export-dialog/export-dialog.component';
import { AssetClassDividendeEnum } from '../../common/enums/common-eums.enum';
import { CancelComponent } from './dialogs/cancel/cancel.component';

@Component({
  selector: 'app-dividendes',
  templateUrl: './dividendes.component.html',
  styleUrls: ['./dividendes.component.scss']
})
export class DividendesComponent extends PswCRUDComponent {
  searchCriteria: DividendeSearchCriteria;
  // Lists
  currencies: Currency[] = [];
  issuers: Issuer[] = [];
  assetClasses: AssetClass[] = [];
  listAssetClass: string[] = [AssetClassDividendeEnum.DIVIDENDE, AssetClassDividendeEnum.COUPON, AssetClassDividendeEnum.DROIT];
  constructor(
    private _dividendeService: DividendeService,
    private _dividendeAuditService: DividendeAuditService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    private _currencyService: CurrenciesService,
    private _issuerService: IssuerService,
    private _assetClassesService: AssetClassesService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.DividendesTitle;
    this.displayedColumns = this.columns = [
      "Isin",
      "Description",
      "AssetClass.ShortName",
      "Currency.ShortName",
      "Issuer.ShortName",
      "ValidationStatus",
      "Operations",
    ];
    this.searchCriteria = new DividendeSearchCriteria();
    this.SEARCH_CONTRAINT = () => {
      return this.searchCriteria.isTouched();
    };
  }
  ngOnInit(): void {
    super.ngOnInit();
    this.getPagedList(null);
    this.fillSearchLists();
  }
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._dividendeService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._dividendeService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }
  fillSearchLists() {
    this._currencyService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.currencies = res;
      });
    this._issuerService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.issuers = res.sort(SORTSTRING);

      });
    
      this._assetClassesService.getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.assetClasses =res.filter(e => this.listAssetClass.includes(e.ShortName)).sort(SORTSTRING);
       
      });
  }
  applySearchCriteria(event?: PageEvent) {
    super.applySearchCriteria(event);
    this._dividendeService
      .Search(this.searchCriteria, this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.listData.data = res.body;
          this.isLoadingResults = false;
          this.updateLength(res.headers, this._dividendeService);
        },
        (err) => {
          this.isEmptyResults = true;
          this.listData.data = [];
          this.isLoadingResults = false;
        }
      );
    return event;
  }
  selectIssuer(e) {
    if (e != null)
    {
      this.searchCriteria.DividendeDTO.IssuerID = e.ID;
    }
    else
    {
      this.searchCriteria.DividendeDTO.IssuerID = null;
    }
  }
  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export Dividendes/Droits",
        project: "referential",
        FieldGroups: [
          {
            Label: "Dividende/Droit",
            GroupName: "FieldsNameList",
            SubGroups: [{ Label: "Dividende" }],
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
        const model = Object.assign({}, this.searchCriteria, ...result);
        this._dividendeService.Download(model, "Dividende.xlsx").subscribe(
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
  Details(element: Dividende){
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
  Validate(element: Dividende){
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
  Cancel(element: Dividende) {
    super.Dialog(
      {
        id: element.ID,
        service: this._dividendeService,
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
  Audit(element: Dividende){
    super.Dialog(
      {
        project: "referential",
        entity: "DividendeAudit",
        service: this._dividendeAuditService,
        id: element.ID,
        title: "Dividende/droit",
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
  Edit(element: Dividende){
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
  Delete(element: Dividende){
    super.Dialog(
      {
        id: element.ID,
        service: this._dividendeService,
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
}
