import { Component, OnInit, ViewChild } from "@angular/core";
import { Tenor } from "../models/tenor.model";
import { MatDialog as MatDialog } from "@angular/material/dialog";
import { MatSnackBar as MatSnackBar } from "@angular/material/snack-bar";
import { PageEvent as PageEvent } from "@angular/material/paginator";
import { TenorService } from "../services/tenor.service";
import { Title } from "@angular/platform-browser";
import { DetailsComponent } from "./dialogs/details/details.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { AddComponent } from "./dialogs/add/add.component";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import * as Titles from "../../common/strings";
import { TenorUnitMap } from "../../common/enums/tenor-units.enum";
import { ActivatedRoute } from "@angular/router";
import { TenorAuditService } from "../services/audit/tenor-audit.service";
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
import { ExcelService } from "src/app/core/services/excel.service";

@Component({
  selector: "app-tenor",
  templateUrl: "./tenor.component.html",
  styleUrls: ["./tenor.component.scss"],
})
export class TenorComponent extends PswCRUDComponent {
  tenorUnitMap = TenorUnitMap;

  constructor(
    private _tenorService: TenorService,
    private _tenorAuditService: TenorAuditService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    private _excelService : ExcelService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Tenor";
    this.displayedColumns = this.columns = [
      "Name",
      "Value",
      "Unit",
      "CreatedOn",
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
   * Get paginated result set of Tenors.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    super.getPagedList(event);
    this._tenorService.GetPagedList(this.pageIndex(), this.pageSize).subscribe(
      (response) => {
        this.isEmptyResults = false;
        this.listData.data = response.body;
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.updateLength(response.headers, this._tenorService);
      },
      (err) => {
        this.listData.data = [];
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
    return event;
  }

  applyFilter(filterValue) {
    this.listData.filter = filterValue.trim().toLowerCase();
  }

  Details(element: Tenor) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element,
        columns: this.displayedColumns,
      },
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  Audit(element: Tenor) {
    super.Dialog(
      {
        project : CONSTS.REFERENTIAL_API_NAME,
        entity : 'TenorAudit',
        service: this._tenorAuditService,
        id: element.ID,
        title: "Tenor",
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
      "80%"
    );
  }

  Edit(element: Tenor) {
    super.Dialog(
      {
        element,
        columns: this.displayedColumns,
      },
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
      "40%"
    );
  }

  Delete(element: Tenor) {
    super.Dialog(
      {
        id: element.ID,
        service: this._tenorService,
      },
      DeleteComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
          this.getPagedList(null);
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  Add() {
    super.Dialog(
      {
        columns: this.displayedColumns,
      },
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
      "40%"
    );
  }

  Export() {
    this._tenorService.Download( this.title+".xlsx").subscribe(
      (response) => {
        this.downloadLoading = false;
      },
      (err) => {
        console.log(err.Message);
      }
    );
    /*this._tenorService.GetAll().subscribe((res) => {
      this._excelService.exportAsExcelFile(
        res.map((x) => {
          return {
            Name: x.Name,
            Value: x.Value,
            Unit : x.Unit,
          };
        }),
        this.title
      );
    });*/
  }

}
