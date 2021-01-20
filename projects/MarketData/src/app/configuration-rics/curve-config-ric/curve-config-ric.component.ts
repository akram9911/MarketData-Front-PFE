import { Component, OnInit } from "@angular/core";
import { MatDialog, MatSnackBar, MatTableDataSource } from "@angular/material";
import { Title } from "@angular/platform-browser";
import { ExcelService } from "src/app/core/services/excel.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { AddComponent } from "./dialogs/add/add.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { CurveConfigRic } from "./models/curve-config-ric.model";
import { CurveConfigRicService } from "./services/curve-config-ric.service";

@Component({
  selector: "app-curve-config-ric",
  templateUrl: "./curve-config-ric.component.html",
  styleUrls: ["./curve-config-ric.component.scss"],
})
export class CurveConfigRicComponent extends BasicCRUDComponent {
  constructor(
    private curveConfigService: CurveConfigRicService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    private _excelService: ExcelService
  ) {
    super(dialog, _sss, _title, snackbarService);
    this.title = "Curves Ric Configuration";
    this.displayedColumns = this.columns = [
      "ChainRic",
      "Type",
      "Currency",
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
    this.curveConfigService.GetAll().subscribe(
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
          //this.ShowNotification(result.message)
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
          //this.ShowNotification(result.message)
        }
      },
      "60%"
    );
  }

  Delete(config: CurveConfigRic) {
    super.Dialog(
      {
        id: config.ID,
        service: this.curveConfigService,
      },
      DeleteComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(result.message);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  Audit(config: CurveConfigRic) {
    super.Dialog(
      {
        id: config.ID,
      },
      AuditComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(result.message);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "80%"
    );
  }

  Export() {
    this.isLoadingResults = true;
    this.curveConfigService.GetAll().subscribe(
      (res) => {
        this._excelService.exportAsExcelFile(
          res.map((x) => {
            return {
              ID: x.ID,
              RowVersion: x.RowVersion,
              CreatedOn: x.CreatedOn,
              ChainRIC: x.ChainRic,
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
    );
  }
}
