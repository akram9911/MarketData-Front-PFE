import { Component, OnInit } from "@angular/core";
import { MatDialog as MatDialog } from "@angular/material/dialog";
import { MatSnackBar as MatSnackBar } from "@angular/material/snack-bar";
import { MatTableDataSource as MatTableDataSource } from "@angular/material/table";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { forkJoin } from "rxjs";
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
import {
  CurrencyService,
  IndexDescriptionService,
  TenorDescriptionService,
} from "../../../basic/services/basic.service";
import {
  Currency,
  IndexDescription,
  TenorDescription,
} from "../../../common/basic.model";
import { AddComponent } from "./dialogs/add/add.component";
import { DetailsComponent } from "./dialogs/details/details.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { FixingConfigRic } from "../models/fixing-config-ric.model";
import { FixingConfigRicAuditService } from "../services/audit/fixing-config-ric-audit.service";
import { FixingConfigRicService } from "../services/fixing-config-ric.service";
import { CONSTS } from "src/environments/environment.consts";

@Component({
  selector: "app-fixing-config-ric",
  templateUrl: "./fixing-config-ric.component.html",
  styleUrls: ["./fixing-config-ric.component.scss"],
})
export class FixingConfigRicComponent extends PswCRUDComponent {
  currencies: Currency[] = [];
  indexDescriptions: IndexDescription[] = [];
  tenorDescriptions: TenorDescription[] = [];

  constructor(
    private fixingConfigService: FixingConfigRicService,
    private fixingConfigAuditService: FixingConfigRicAuditService,
    private currencyService: CurrencyService,
    private indexService: IndexDescriptionService,
    private tenorService: TenorDescriptionService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    private _excelService: ExcelService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Fixing Ric Configuration";
    this.displayedColumns = this.columns = [
      "Ric",
      "Description",
      "SourceApi",
      "IsActive",
      "Operations",
    ];
    this.IsPagedComponent = false;
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.getAll();
    this.fillLists();
  }

  getAll(): void {
    super.getAll();
    this.fixingConfigService.GetAll().subscribe(
      (res) => {
        this.listData = new MatTableDataSource(res);
      },
      (err) => {
        console.log(err);
      },
      () => {
        this.isLoadingResults = false;
      }
    );
  }

  fillLists(): void {
    forkJoin([
      this.currencyService.getAll(),
      this.indexService.getAll(),
      this.tenorService.getAll(),
    ]).subscribe(
      (res) => {
        this.currencies = res[0];
        this.indexDescriptions = res[1];
        this.tenorDescriptions = res[2];
      },
      (err) => {
        console.log(err);
      }
    );
  }

  Edit(config: FixingConfigRic) {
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

  Details(config: FixingConfigRic) {
    super.Dialog(config, DetailsComponent, (result) => {}, "60%", "80%");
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

  Delete(config: FixingConfigRic) {
    super.Dialog(
      {
        id: config.ID,
        service: this.fixingConfigService,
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

  Audit(config: FixingConfigRic) {
    super.Dialog(
      {
        project : CONSTS.MARKET_PROJECT_NAME,
        entity : 'FixingAudit',
        service: this.fixingConfigAuditService,
        id: config.ID,
        title: "Fixing Configuration",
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
    this.isLoadingResults = true;
    this.fixingConfigService.Download( this.title+".xlsx").subscribe(
      () => {
        this.isLoadingResults = false;
      },
      (err) => {
        console.log(err.Message);
      }
    );
    /*this.fixingConfigService.GetAll().subscribe(
      (res) => {
        this._excelService.exportAsExcelFile(
          res.map((x) => {
            return {
              ID: x.ID,
              RowVersion: x.RowVersion,
              CreatedOn: x.CreatedOn,
              Currency:
                x.CurrencyID != null
                  ? this.currencies.find((c) => c.ID == x.CurrencyID).ShortName
                  : "-",
              TenorDescription:
                x.TenorDescriptionID != null
                  ? this.tenorDescriptions.find(
                      (c) => c.ID == x.TenorDescriptionID
                    ).ShortName
                  : "-",

              PriceHistoryTemplate: x.PriceHistoryTemplate,
              EndOfDayTemplate: x.EndOfDayTemplate,
              IntraDayTemplate: x.IntraDayTemplate,
              IsActive: x.IsActive,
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
