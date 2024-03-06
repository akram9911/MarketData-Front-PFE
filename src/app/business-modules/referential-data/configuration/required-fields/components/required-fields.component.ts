import { Component } from "@angular/core";
import { RequiredFields } from "../models/required-fields.model";
import * as Titles from "../../../common/strings";
import { MatDialog as MatDialog } from "@angular/material/dialog";
import { MatSnackBar as MatSnackBar } from "@angular/material/snack-bar";
import { PageEvent as PageEvent } from "@angular/material/paginator";
import { RequiredFieldsService } from "../services/required-fields.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { AddComponent } from "./dialogs/add/add.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { takeUntil } from "rxjs/operators";
import { ExcelService } from "src/app/core/services/excel.service";
import { ActivatedRoute } from "@angular/router";
import { RequiredFieldsAuditService } from "../services/audit/required-fields-audit.service";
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

@Component({
  selector: "app-required-fields",
  templateUrl: "./required-fields.component.html",
  styleUrls: ["./required-fields.component.scss"],
})
export class RequiredFieldsComponent extends PswCRUDComponent {
  /**
   *  Equity Component Constructor
   * @param _bondService
   * @param titleService
   * @param dialog
   * @param snackBarNotification
   */
  constructor(
    private _requiredFieldService: RequiredFieldsService,
    private _requiredFieldAuditService: RequiredFieldsAuditService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private snackBarNotification: MatSnackBar,
    private _excelService: ExcelService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.RequiredFieldsConfigurationsTitle;
    this.displayedColumns = this.columns = [
      "SwiftCode.ShortName",
      "ExDate",
      "Price",
      "OptionPeriodStart",
      "OptionPeriodEnd",
      "NewIsin",
      "ParityIn",
      "ParityOut",
      "LastTradingDate",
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
   * Get paginated result set of BAM Curve.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._requiredFieldService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;

          this.updateLength(response.headers, this._requiredFieldService);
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

  Export() {
    this._requiredFieldService.Download( "required_fields.xlsx").subscribe(
      (response) => {
        this.downloadLoading = false;
      },
      (err) => {
        this.snackBarNotification.open(err.Message);
      }
    );
  /*  this._requiredFieldService.GetPagedList(1, 999).subscribe((res) => {
      console.log(res);
      this._excelService.exportAsExcelFile(
        res.body.map((x) => {
          return {
            ID: x.ID,
            SwiftCode: x.SwiftCode.ShortName,
            NewIsin: x.NewIsin,
            NewName: x.NewName,
            OldName: x.OldName,
            OptionPeriodStart: x.OptionPeriodStart,
            OptionPeriodEnd: x.OptionPeriodEnd,
            LastTradingDate: x.LastTradingDate,
            ExDate: x.ExDate,
            ParityIn: x.ParityIn,
            ParityOut: x.ParityOut,
            Price: x.Price,
          };
        }),
        "required_fields"
      );
    });*/
  }

  Audit(element: RequiredFields) {
    super.Dialog(
      {
        project: CONSTS.REFERENTIAL_PROJECT_NAME,
        entity: "CaRequiredFieldAudit",
        service: this._requiredFieldAuditService,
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
  Edit(element: RequiredFields) {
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
  Delete(element: RequiredFields) {
    super.Dialog(
      {
        id: element.ID,
        service: this._requiredFieldService,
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
