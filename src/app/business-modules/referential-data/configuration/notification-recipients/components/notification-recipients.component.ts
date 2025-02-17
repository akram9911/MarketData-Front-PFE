import { Component } from "@angular/core";
import * as Titles from "../../../common/strings";
import { MatDialog as MatDialog } from "@angular/material/dialog";
import { MatSnackBar as MatSnackBar } from "@angular/material/snack-bar";
import { PageEvent as PageEvent } from "@angular/material/paginator";
import { NotificationRecipientService } from "../services/notification-recipient.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { AddComponent } from "./dialogs/add/add.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { takeUntil } from "rxjs/operators";
import { ExcelService } from "src/app/core/services/excel.service";
import { ActivatedRoute } from "@angular/router";
import { NotificationRecipientAuditService } from "../services/audit/notification-recipient-audit.service";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_DELETED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
  NOTIFICATION_RESTORED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { CONSTS } from "src/environments/environment.consts";
import { NotificationRecipient } from "../models/notification-recipient.model";
import { NotificationType, NotificationTypeMap } from "../../../common/enums/tables.enum";
import { NotificationPreference } from "../models/notification-preference.model";

@Component({
  selector: "app-notification-recipients",
  templateUrl: "./notification-recipients.component.html",
  styleUrls: ["./notification-recipients.component.scss"],
})
export class NotificationRecipientsComponent extends PswCRUDComponent {
  notificationTypeKeys = Array.from(NotificationTypeMap.keys());
  notificationTypeValues = Array.from(NotificationTypeMap.values());
  notificationTypes = NotificationTypeMap;

  /**
   *  Notification Recipients Component Constructor
   * @param _notificationRecipientService
   * @param _notificationRecipientAuditService
   * @param titleService
   * @param dialog
   * @param snackBarNotification
   */
  constructor(
    private _notificationRecipientService: NotificationRecipientService,
    private _notificationRecipientAuditService: NotificationRecipientAuditService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private snackBarNotification: MatSnackBar,
    private _excelService: ExcelService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.NotificationRecipientTitle;
    this.displayedColumns = this.columns = [
      "Name",
      "Email",
      ...this.notificationTypeValues,
      "Operations",
    ];
    this.SEARCH_CONTRAINT = () => {
      return false;
    };
  }

  ngOnInit() {
    super.ngOnInit();
    this.getPagedList(null);
  }

  /**
   * Get paginated result set of Notification Recipients.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._notificationRecipientService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;

          this.updateLength(response.headers, this._notificationRecipientService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  applyFilter(filterValue: string) {
    this.listData.filter = filterValue;
  }

  hasNotification(preferences: NotificationPreference[], notificationType: number): boolean {
    return preferences.some(preference => {
      const preferenceType = preference.NotificationType;
  
      if (typeof preferenceType === 'string') {
        for (const [key, value] of NotificationTypeMap.entries()) {
          if (value === preferenceType) {
            return key === notificationType; 
          }
        }
        return false; 
      }
  
      return preferenceType === notificationType;
    });
  }

  Audit(element: NotificationRecipient) {
    super.Dialog(
      {
        project: CONSTS.REFERENTIAL_PROJECT_NAME,
        entity: "NotificationRecipientAudit",
        service: this._notificationRecipientAuditService,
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

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: NotificationRecipient) {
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
      "40%"
    );
  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: NotificationRecipient) {
    super.Dialog(
      {
        id: element.ID,
        service: this._notificationRecipientService,
      },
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
      "40%"
    );
  }
}
