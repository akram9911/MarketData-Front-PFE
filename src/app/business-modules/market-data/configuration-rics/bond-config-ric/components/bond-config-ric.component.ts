import { Component, OnInit } from "@angular/core";
import { MatDialog as MatDialog } from "@angular/material/dialog";
import { MatSnackBar as MatSnackBar } from "@angular/material/snack-bar";
import { MatTableDataSource as MatTableDataSource } from "@angular/material/table";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { Observable } from "rxjs";
import { ExcelService } from "src/app/core/services/excel.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
  NOTIFICATION_RESTORED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { AddComponent } from "./dialogs/add/add.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { BondConfigRic } from "../models/bond-config-ric.model";
import { BondConfigRicAuditService } from "../services/audit/bond-config-ric-audit.service";
import { BondConfigRicService } from "../services/bond-config-ric.service";
import { CONSTS } from "src/environments/environment.consts";


@Component({
  selector: "app-bond-config-ric",
  templateUrl: "./bond-config-ric.component.html",
  styleUrls: ["./bond-config-ric.component.scss"],
})
export class BondConfigRicComponent extends PswCRUDComponent {
  configs: BondConfigRic[] = [];

  constructor(
    private bondConfigService: BondConfigRicService,
    private bondConfigAuditService: BondConfigRicAuditService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    private _excelService: ExcelService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Bonds Ric Configuration";
    this.displayedColumns = this.columns = [
      "Ric",
      "Description",
      "ChainRIC",
      "SourceApi",
      "EndOfDayTemplate",
      "IntraDayTemplate",
      "PriceHistoryTemplate",
      "IsActive",
      "Operations",
    ];
    this.IsPagedComponent = false;
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.getAll();
  }

  getAll(): void {
    super.getAll();
    this.bondConfigService.GetAll().subscribe(
      (res) => {
  this.listData = new MatTableDataSource<BondConfigRic>(res || []);
  this.isEmptyResults = !res || res.length === 0;
},
(err) => {
  console.log(err);
  this.isEmptyResults = true;
  this.listData = new MatTableDataSource<BondConfigRic>([]);
},
      () => {
        this.isLoadingResults = false;
      }
    );
  }

  Edit(config: BondConfigRic) {
    super.Dialog(
      config,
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
      "60%"
    );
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
      "60%"
    );
  }

  Delete(config: BondConfigRic) {
    super.Dialog(
      {
        id: config.ID,
        service: this.bondConfigService,
      },
      DeleteComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(result.message);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  Audit(config: BondConfigRic) {
    super.Dialog(
      {
        project : CONSTS.MARKET_PROJECT_NAME,
        entity : 'BondAudit',
        service: this.bondConfigAuditService,
        id: config.ID,
        title: "Bond Configuration",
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

  Export() {
    this.isLoadingResults = true;
    this.bondConfigService.Download( this.title+".xlsx").subscribe(
      () => {
        this.isLoadingResults = false;
      },
      (err) => {
        console.log(err.Message);
      }
    );
    /*this.bondConfigService.GetAll().subscribe(
      (res) => {
        this._excelService.exportAsExcelFile(
          res.map((x) => {
            return {
              ID: x.ID,
              RowVersion: x.RowVersion,
              CreatedOn: x.CreatedOn,
              ChainRIC: x.ChainRIC,
              Description: x.Description,
              Ric: x.Ric,
              PriceHistoryTemplate: x.PriceHistoryTemplate,
              EndOfDayTemplate: x.EndOfDayTemplate,
              IntraDayTemplate: x.IntraDayTemplate,
              IsActive: x.IsActive,
              SourceApi: x.SourceApi,
            };
          }),
          this.title
        );
      },
      (err) => {
        console.log(err);
      },
      () => {
        this.isLoadingResults = false;
      }
    );*/
  }
}
