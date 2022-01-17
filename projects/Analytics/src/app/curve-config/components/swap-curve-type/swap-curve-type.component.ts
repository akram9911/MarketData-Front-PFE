import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { MatTableDataSource } from "@angular/material/table";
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
import {
  CurveConfigCountryMap,
  CurveConfigCurrencyMap,
  CurveConfigTenorMap,
  CurveMap,
  CurveTypeMap,
} from "../../common/enums";
import { FixingConfigComponent } from "./dialogs/fixing-config/fixing-config.component";
import { UpdateSwapCurveComponent } from "./dialogs/update-swap-curve/update-swap-curve.component";
import { SwapCurveTypeService } from "./services/swap-curve-type.service";

@Component({
  selector: "app-swap-curve-type",
  templateUrl: "./swap-curve-type.component.html",
  styleUrls: ["./swap-curve-type.component.scss"],
})
export class SwapCurveTypeComponent extends PswCRUDComponent {
  curves = CurveMap;
  currencies = CurveConfigCurrencyMap;
  curveTypes = [];
  insturmentConfigs = [];

  curveTypeMap = CurveTypeMap;
  countriesMap = CurveConfigCountryMap;
  currenciesMap = CurveConfigCurrencyMap;
  tenorsMap = CurveConfigTenorMap;
  constructor(
    private swapctService: SwapCurveTypeService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Swap Curve Type Configuration";
    this.displayedColumns = this.columns = [
      "Curve",
      "Currency",
      "CurveTypeConfig",
      "InsturmentConfig",
      "IsBasedOnCustomFixing",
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
    this.swapctService.GetAll().subscribe(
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
      UpdateSwapCurveComponent,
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

  FixingConfiguration(element) {
    super.Dialog(
      {
        element,
      },
      FixingConfigComponent,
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

  Delete(element) {
    super.Dialog(
      {
        id: element.ID,
        service: this.swapctService,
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
