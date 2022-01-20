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
import { FixingConfigComponent } from "../swap-curve-type/dialogs/fixing-config/fixing-config.component";
import { BondFixingComponent } from "./dialogs/bond-fixing/bond-fixing.component";
import { UpdateBondCurveComponent } from "./dialogs/update-bond-curve/update-bond-curve.component";
import { BondCurveTypeService } from "./services/bond-curve-type.service";

@Component({
  selector: "app-bond-curve-type",
  templateUrl: "./bond-curve-type.component.html",
  styleUrls: ["./bond-curve-type.component.scss"],
})
export class BondCurveTypeComponent extends PswCRUDComponent {
  curves = CurveMap;
  currencies = CurveConfigCurrencyMap;
  curveTypes = [];
  insturmentConfigs = [];

  curveTypeMap = CurveTypeMap;
  countriesMap = CurveConfigCountryMap;
  tenorsMap = CurveConfigTenorMap;
  constructor(
    private bondctService: BondCurveTypeService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Bond Curve Type Configuration";
    this.displayedColumns = this.columns = [
      "Curve",
      "Currency",
      "CurveTypeConfig",
      "InsturmentConfig",
      "IsBasedOnCustomFixing",
      "IsBDT",
      "Indexation",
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
    this.bondctService.GetAll().subscribe(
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
      UpdateBondCurveComponent,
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

  BondFixing() {
    super.Dialog(
      {},
      BondFixingComponent,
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
        service: this.bondctService,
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
