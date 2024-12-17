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
  NOTIFICATION_EDITED_ELEMENT,
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_RESTORED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  CurrencyService,
  TenorDescriptionService,
} from "../../../basic/services/basic.service";
import { Currency, TenorDescription } from "../../../common/basic.model";
import { CurveConfigRic } from "../../curve-config-ric/models/curve-config-ric.model";
import { AddComponent } from "./dialogs/add/add.component";
import { DetailsComponent } from "./dialogs/details/details.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { ForexConfigRicAuditService } from "../services/audit/forex-config-ric-audit.service";
import { ForexConfigRicService } from "../services/forex-config-ric.service";
import { CONSTS } from "src/environments/environment.consts";

@Component({
  selector: "app-forex-config-ric",
  templateUrl: "./forex-config-ric.component.html",
  styleUrls: ["./forex-config-ric.component.scss"],
})
export class ForexConfigRicComponent extends PswCRUDComponent {
  currencies: Currency[] = [];
  tenorDescriptions: TenorDescription[] = [];

  constructor(
    private forexConfigService: ForexConfigRicService,
    private forexConfigAuditService: ForexConfigRicAuditService,
    private currencyService: CurrencyService,
    private tenorService: TenorDescriptionService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    private _excelService: ExcelService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Forexes Ric Configuration";
    this.displayedColumns = this.columns = [
      "Ric",
      "Description",
      "RateFactor",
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
    this.forexConfigService.GetAll().subscribe(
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
      this.tenorService.getAll(),
    ]).subscribe(
      (res) => {
        this.currencies = res[0];
        this.tenorDescriptions = res[1];
      },
      (err) => {
        console.log(err);
      }
    );
  }

  Edit(config: CurveConfigRic) {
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

  Details(config: CurveConfigRic) {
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

  Delete(config: CurveConfigRic) {
    super.Dialog(
      {
        id: config.ID,
        service: this.forexConfigService,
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

  Audit(config: CurveConfigRic) {
    super.Dialog(
      {
       project : CONSTS.MARKET_PROJECT_NAME,
       entity : 'ForexAudit',
        service: this.forexConfigAuditService,
        id: config.ID,
        title: "Forex Configuration",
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
    this.forexConfigService.Download( this.title+".xlsx").subscribe(
      () => {
        this.isLoadingResults = false;
      },
      (err) => {
        console.log(err.Message);
      }
    );
    /*this.forexConfigService.GetAll().subscribe(
      (res) => {
        this._excelService.exportAsExcelFile(
          res.map((x) => {
            return {
              ID: x.ID,
              RowVersion: x.RowVersion,
              CreatedOn: x.CreatedOn,
              Ric: x.Ric,
              Description: x.Description,
              Currency:
                x.CurrencyID != null
                  ? this.currencies.find((c) => c.ID == x.CurrencyID).ShortName
                  : "-",
              CurrencyDest:
                x.CurrencyDestID != null
                  ? this.currencies.find((c) => c.ID == x.CurrencyDestID)
                      .ShortName
                  : "-",
              TenorDescription:
                x.TenorDescriptionID != null
                  ? this.tenorDescriptions.find(
                      (c) => c.ID == x.TenorDescriptionID
                    ).ShortName
                  : "-",
              SourceApi: x.SourceApi,
              Type: x.Type,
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
