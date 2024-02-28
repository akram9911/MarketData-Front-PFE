import { Component, OnInit } from '@angular/core';
import { PswCRUDComponent } from 'src/app/core/ui/components/psw-crud/psw-crud.component';
import { IndiceService } from '../services/indice.service';
import { IndiceAuditService } from '../services/audit/indice-audit.service';
import { Title } from '@angular/platform-browser';
import { MatLegacyDialog as MatDialog } from '@angular/material/legacy-dialog';
import { MatLegacySnackBar as MatSnackBar } from '@angular/material/legacy-snack-bar';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { ActivatedRoute } from '@angular/router';
import * as Titles from "../../common/strings";
import { Indice } from '../models/indice.model';
import { Currency, EquityClass, EquityType, Issuer, Sector, StockExchange } from '../../common/models/common-models.model';
import { LegacyPageEvent as PageEvent } from '@angular/material/legacy-paginator';
import { startWith, map, takeUntil } from "rxjs/operators";
import { SORTSTRING } from "src/app/core/common/helpers/helpers";
import { AddComponent } from './dialogs/add/add.component';
import { DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { NOTIFICATION_ADDED_ELEMENT, NOTIFICATION_DELETED_ELEMENT, NOTIFICATION_EDITED_ELEMENT, NOTIFICATION_RESTORED_ELEMENT } from 'src/app/core/ui/helpers/notification-messages';
import { DetailsComponent } from './dialogs/details/details.component';
import { CONSTS } from 'src/environments/environment.consts';
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { DeleteComponent } from './dialogs/delete/delete.component';
import { EditComponent } from './dialogs/edit/edit.component';
import { IndiceSearchCriteria } from '../models/indice-search-criteria.model';
import { BasicModel } from '../../common/models/basic-model.model';
import { QuotationModesService } from '../../basic/services/basic.service';
import { ExportDialogComponent } from 'src/app/core/ui/components/export-dialog/export-dialog.component';

@Component({
  selector: 'app-indices',
  templateUrl: './indices.component.html',
  styleUrls: ['./indices.component.scss']
})
export class IndicesComponent extends PswCRUDComponent {


  // Lists
  currencies: Currency[] = [];
  equityClasses: EquityClass[] = [];
  equityTypes: EquityType[] = [];
  issuers: Issuer[] = [];
  sectors: Sector[] = [];
  stockExchanges: StockExchange[] = [];
  quotationModes: BasicModel[] = [];

  searchCriteria: IndiceSearchCriteria;

  constructor(
    private _indiceService: IndiceService,
    private _indiceAuditService: IndiceAuditService,
    private _quotationModesService: QuotationModesService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    route: ActivatedRoute
  ) {

    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.IndicesTitle;

    this.displayedColumns = this.columns = [
      "Isin",
      "Name",
      "Currency.ShortName",
      "Ticker",
      "SecteurIndice.ShortName",
      "TypeIndice.ShortName",
      "Operations",
    ];
    this.searchCriteria = new IndiceSearchCriteria();
    this.SEARCH_CONTRAINT = () => {
      return this.searchCriteria.isTouched();
    };

  }

  ngOnInit(): void {
    super.ngOnInit();
    this.getPagedList(null);
    //this.listData.data =[];
    this.isEmptyResults = true;
    this.isLoadingResults = false;
    this.fillSearchLists();
  }
  fillSearchLists() {
    this._quotationModesService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.quotationModes = res;
      });
  }

  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._indiceService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {

          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._indiceService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }
  selectIsinIndice(e) {
    this.searchCriteria.Indice.Isin = e?.Isin ? e.Isin : null;
  }

  applySearchCriteria(event?: PageEvent) {
    if (this.searchCriteria.Indice.Isin == "") {
      this.searchCriteria.Indice.Isin = null;
    }
    if (this.searchCriteria.Indice.CodeMnemonique == "") {
      this.searchCriteria.Indice.CodeMnemonique = null;
    }
    if (this.searchCriteria.Indice.Gestionnaire == "") {
      this.searchCriteria.Indice.Gestionnaire = null;
    }
    if (this.searchCriteria.Indice.Superviseur == "") {
      this.searchCriteria.Indice.Superviseur = null;
    }
    super.applySearchCriteria(event);
    this._indiceService
      .Search(this.searchCriteria, this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.listData.data = res.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(res.headers, this._indiceService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
  }


  Details(element: Indice) {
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

  Audit(element: Indice) {
    super.Dialog(
      {
        project: CONSTS.REFERENTIAL_PROJECT_NAME,
        entity: "IndiceAudit",
        service: this._indiceAuditService,
        id: element.ID,
        title: this.title,
      },
      AuditComponent,
      (result) => {
        if (result) {
          switch (result.status) {
            case DialogResponseStatus.Success:
              this.ShowNotification(NOTIFICATION_RESTORED_ELEMENT);
              this.getPagedList(null);
          }
        }
      },
      "90%"
    );
  }
  Edit(element: Indice) {
    super.Dialog(
      element,
      EditComponent,
      (result) => {
        if (result) {
          switch (result.status) {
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
  Delete(element: Indice) {
    super.Dialog(
      element,
      DeleteComponent,
      (result) => {
        if (result) {
          switch (result.status) {
            case DialogResponseStatus.Success:
              this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
              this.getPagedList(null);
          }
        }
      },
      "40%"
    );
  }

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
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export Indices",
        project: "referential",
        FieldGroups: [
          {
            Label: "Indices",
            GroupName: "IndiceFieldsNameList",
            SubGroups: [{ Label: "Indice" }],
          },
          {
            Label: "Composition Indices",
            GroupName: "IndiceCompositionNameList",
            SubGroups: [{ Label: "CompoIndice" }],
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
        this._indiceService.Download(model, "Indices.xlsx").subscribe(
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
    return this.searchCriteria;
  }


}
