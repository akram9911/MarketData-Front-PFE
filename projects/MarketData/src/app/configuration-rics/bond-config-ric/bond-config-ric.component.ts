import { Component, OnInit } from "@angular/core";
import { MatDialog, MatSnackBar } from "@angular/material";
import { Title } from "@angular/platform-browser";
import { Observable } from "rxjs";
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
import { BondConfigRic } from "./models/bond-config-ric.model";
import { BondConfigRicService } from "./services/bond-config-ric.service";

@Component({
  selector: "app-bond-config-ric",
  templateUrl: "./bond-config-ric.component.html",
  styleUrls: ["./bond-config-ric.component.scss"],
})
export class BondConfigRicComponent extends BasicCRUDComponent {
  configs: BondConfigRic[] = [];

  constructor(
    private bondConfigService: BondConfigRicService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    private _excelService: ExcelService
  ) {
    super(dialog, _sss, _title, snackbarService);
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
        this.configs = res;
      },
      (err) => {
        console.log(err);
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

  Delete(config: BondConfigRic) {
    super.Dialog(
      {
        id : config.ID,
        service : this.bondConfigService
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

  Audit(config: BondConfigRic) {
    super.Dialog(
      {
        id : config.ID,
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
}
