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
import {
  CurveConfigCountryMap,
  CurveConfigCurrencyMap,
  CurveConfigTenorMap,
  CurveTypeMap,
} from "../../common/enums";
import { UpdateCurveTypeConfigComponent } from "../common/dialogs/update-curve-type-config/update-curve-type-config.component";
import { CurveResultService } from "./services/curve-result.service";

@Component({
  selector: "app-curve-type-config",
  templateUrl: "./curve-type-config.component.html",
  styleUrls: ["./curve-type-config.component.scss"],
})
export class CurveTypeConfigComponent extends PswCRUDComponent {
  curveTypes = CurveTypeMap;
  currencies = CurveConfigCurrencyMap;
  tenors = CurveConfigTenorMap;
  countries = CurveConfigCountryMap;
  constructor(
    private curveResultService: CurveResultService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Curve Type Configuration";
    this.displayedColumns = this.columns = [
      "Name",
      "CurveType",
      "CurrencyOne",
      "CurrencyTwo",
      "Tenor",
      "Issuer",
      "Country",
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
    this.curveResultService.GetAll().subscribe(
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
      UpdateCurveTypeConfigComponent,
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

  Delete(element) {
    super.Dialog(
      {
        id: element.ID,
        service: this.curveResultService,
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
