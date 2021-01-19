import { Component, OnInit } from "@angular/core";
import { MatDialog, MatSnackBar } from "@angular/material";
import { Title } from "@angular/platform-browser";
import { Observable } from "rxjs";
import { ExcelService } from "src/app/core/services/excel.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { NOTIFICATION_EDITED_ELEMENT } from "src/app/core/ui/helpers/notification-messages";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { EditComponent } from "./dialogs/edit/edit.component";
import { BondConfigRic } from "./models/bond-config-ric.model";
import { BondConfigRicService } from "./services/bond-config-ric.service";

@Component({
  selector: "app-bond-config-ric",
  templateUrl: "./bond-config-ric.component.html",
  styleUrls: ["./bond-config-ric.component.scss"],
})
export class BondConfigRicComponent extends BasicCRUDComponent {
  configs$: Observable<BondConfigRic[]> = this.bondConfigService.configs$;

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
      "ChainRIC",
      "Ric",
      "Description",
      "SourceApi",
      "EndOfDayTemplate",
      "IntraDayTemplate",
      "PriceHistoryTemplate",
      "IsActive",
      "Operations",
    ];
  }

  ngOnInit(): void {}

  Edit(config: BondConfigRic) {
    super.Dialog(config, EditComponent, (result) => {
      if (result.status == DialogResponseStatus.Success) {
        this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
        this.configs$ = this.bondConfigService.configs$;
      }
      if (result.status == DialogResponseStatus.Error) {
        //this.ShowNotification(result.message)
      }
    }, "60%");
  }
}
