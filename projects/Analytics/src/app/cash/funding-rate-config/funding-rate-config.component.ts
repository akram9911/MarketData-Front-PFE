import { Component, OnInit } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { AddComponent } from "./dialogs/add/add.component";
import { AddComponent as EffectiveFundingRateAdd } from "../effective-funding-rate/dialogs/add/add.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { FundingRateConfiguration } from "./models/funding-rate-config.model";
import { FundingRateConfigService } from "./services/funding-rate-config.service";

@Component({
  selector: "app-funding-rate-config",
  templateUrl: "./funding-rate-config.component.html",
  styleUrls: ["./funding-rate-config.component.scss"],
})
export class FundingRateConfigComponent extends PswCRUDComponent {
  configs: FundingRateConfiguration[] = [];

  constructor(
    private fundingRateConfigService: FundingRateConfigService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Funding Rate Configuration";
    this.displayedColumns = this.columns = [
      "Currency",
      "Folder",
      "TmpReference",
      "DayCountConvention",
      "Fixing",
      "IsIntraDayTemplate",
      "Spread",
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
    this.fundingRateConfigService.GetAll().subscribe(
      (res) => {
        this.listData = new MatTableDataSource(res);
        this.isLoadingResults = false;
        this.isEmptyResults = false;
      },
      (err) => {
        this.isLoadingResults = false;
        this.isEmptyResults = true;
      }
    );
  }

  Edit(config: FundingRateConfiguration) {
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

  AddEffectiveFundingRate(element): void {
    super.Dialog(element, EffectiveFundingRateAdd, (res) => {}, "60%");
  }

  Delete(config: FundingRateConfiguration) {
    super.Dialog(
      {
        id: config.ID,
        service: this.fundingRateConfigService,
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

  /*   Audit(config: FundingRateConfiguration) {
    super.Dialog(
      {
        allColumns: this.auditLabels,
        initialColumns: this.auditLabels.slice(0, 4),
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
  } */
}
