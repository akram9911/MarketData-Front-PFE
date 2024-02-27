import { Component, OnInit } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { NOTIFICATION_ADDED_ELEMENT } from "src/app/core/ui/helpers/notification-messages";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { CurveConfigCurrencyMap, CurveTypeMap } from "../../common/enums";
import { TenorConfigComponent } from "../common/dialogs/tenor-config/tenor-config.component";
import { UpdateCurveTenorConfigComponent } from "./dialogs/update-curve-tenor-config/update-curve-tenor-config.component";
import { CurveTenorConfigService } from "./services/curve-tenor-config.service";

@Component({
  selector: "app-curve-tenor-config",
  templateUrl: "./curve-tenor-config.component.html",
  styleUrls: ["./curve-tenor-config.component.scss"],
})
export class CurveTenorConfigComponent extends PswCRUDComponent {
  curveTypeMap = CurveTypeMap;
  currencies = CurveConfigCurrencyMap;
  constructor(
    private curveTenorConfigService: CurveTenorConfigService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Tenor Curve Configuration";
    this.displayedColumns = this.columns = [
      "CurveType",
      "Currency",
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
    this.curveTenorConfigService.GetAll().subscribe(
      (res) => {
        this.listData = new MatTableDataSource(res);
        this.isLoadingResults = false;
        this.isEmptyResults = false;
      },
      (err) => {
        this.listData.data = [];
        this.isLoadingResults = false;
        this.isEmptyResults = true;
      }
    );
  }

  Update(element = null, update = false) {
    super.Dialog(
      {
        element,
        update,
      },
      UpdateCurveTenorConfigComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "80%"
    );
  }

  TenorConfigs() {
    super.Dialog({}, TenorConfigComponent, (result) => {}, "80%");
  }

  Delete(element) {
    super.Dialog(
      {
        id: element.ID,
        service: this.curveTenorConfigService,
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
}
