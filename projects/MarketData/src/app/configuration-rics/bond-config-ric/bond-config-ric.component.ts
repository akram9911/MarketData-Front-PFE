import { Component, OnInit } from "@angular/core";
import { MatDialog, MatSnackBar } from "@angular/material";
import { Title } from "@angular/platform-browser";
import { Observable } from "rxjs";
import { ExcelService } from "src/app/core/services/excel.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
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
    this.displayedColumns = [
      "ChainRIC",
      "Ric",
      "Description",
      "SourceApi",
      "EndOfDayTemplate",
      "IntraDayTemplate",
      "PriceHistoryTemplate",
      "IsActive",
      "Operations"
    ];
  }

  ngOnInit(): void {}
}
