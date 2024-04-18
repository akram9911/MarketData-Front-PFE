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
import { NOTIFICATION_ADDED_ELEMENT } from 'src/app/core/ui/helpers/notification-messages';
import { PageEvent } from '@angular/material/paginator';
import { takeUntil } from 'rxjs/operators';
import { Dividende } from '../models/dividende.model';

@Component({
  selector: 'app-dividendes',
  templateUrl: './dividendes.component.html',
  styleUrls: ['./dividendes.component.scss']
})
export class DividendesComponent extends PswCRUDComponent {
  constructor(
    private _dividendeService: DividendeService,
    private _dividendeAuditService: DividendeAuditService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.DividendesTitle;
    this.displayedColumns = this.columns = [
      "Isin",
      "Currency.ShortName",
      "Issuer.ShortName",
      "DebutExcercice",
      "FinExcercice",
      "Bond.Isin",
      "ValidationStatus",
      "Operations",
    ];
  }
  ngOnInit(): void {
    super.ngOnInit();
    this.getPagedList(null);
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
  Export() {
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

  }
  Validate(element: Dividende){

  }
  Audit(element: Dividende){

  }
  Edit(element: Dividende){

  }
  Delete(element: Dividende){

  }
}
