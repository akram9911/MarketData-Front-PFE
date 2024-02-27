import { Component, OnInit, ViewChild } from "@angular/core";
import { DssField } from "../models/field-mapping.model";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { FieldMappingService } from "../services/field-mapping.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { AddComponent } from "./dialogs/add/add.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { takeUntil } from "rxjs/operators";
import { ActivatedRoute } from "@angular/router";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_DELETED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
  NOTIFICATION_RESTORED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { FieldMappingAuditService } from "../services/audit/field-mapping-audit.service";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { CONSTS } from "src/environments/environment.consts";

@Component({
  selector: "app-field-mapping",
  templateUrl: "./field-mapping.component.html",
  styleUrls: ["./field-mapping.component.scss"],
})
export class FieldMappingComponent extends PswCRUDComponent {
  constructor(
    private _dssService: FieldMappingService,
    private _dssAuditService: FieldMappingAuditService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private snackBarNotification: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.displayedColumns = this.columns = [
      "DssDescription",
      "FieldName",
      "ExtractionTemplate",
      "FieldType",
      "Active",
      "Operations",
    ];
    this.title = "Market Data Dss Fields Mapping";
  }

  ngOnInit() {
    super.ngOnInit();
    this.getPagedList(null);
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
    this._dssService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._dssService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  Add() {
    super.Dialog(
      {},
      AddComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  Delete(element: DssField) {
    super.Dialog(
      {
        id: element.ID,
        service: this._dssService,
      },
      DeleteComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  Edit(element: DssField) {
    super.Dialog(
      {
        element,
      },
      EditComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  Audit(element: DssField) {
    super.Dialog(
      {
        project : CONSTS.MARKET_PROJECT_NAME,
        entity : "DssFieldAudit",
        initialColumns: this.auditLabels.slice(0, 4),
        service: this._dssAuditService,
        id: element.ID,
        title: "DSS Field Mapping",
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
}
