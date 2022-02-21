import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { InstrumentConfigurationComponent } from "./components/instrument-configuration/instrument-configuration.component";
import { UpdateCommonComponent } from "./dialogs/update-common/update-common.component";
import { SWAP_CURVE_TYPES } from "./models/swap-configuration.model";
import { PricingConfigurationService } from "./services/pricing-configuration.service";
import { CurveConfigFolderService } from "./services/curve-config-folder.service";
import { DeskService } from "./services/desk.service";
import { FixingService } from "./services/fixing.service";
import { UpdateConfigurationComponent } from "./wizards/update-configuration/update-configuration.component";

@Component({
  selector: "app-curve-config",
  templateUrl: "./curve-config.component.html",
  styleUrls: ["./curve-config.component.scss"],
})
export class CurveConfigComponent implements OnInit {
  isLoadingResults = false;
  configurations = [];

  displayColumns = ['ID', 'Name', 'Desk','Default', 'Operations']
  constructor(
    private dialog: MatDialog,
    private sss: SidebarStateService,
    private configService: PricingConfigurationService
  ) {
    this.sss.setIsNavDisabled(false);
  }

  ngOnInit(): void {
    this.getAllCommon();
  }

  getAllCommon(): void {
    this.configService.GetAll().subscribe(
      (res) => {
        this.configurations = res;
      },
      (err) => {
        this.configurations = [];
      }
    );
  }

  UpdateCommon(element, update, type): void {
    this.dialog
      .open(UpdateCommonComponent, {
        data: {
          element: element,
          type: "Configuration",
          update: update,
        },
        width: "60%",
      })
      .afterClosed()
      .subscribe((res) => {
        this.getAllCommon();
      });
  }

  DeleteCommon(element, type): void {
    this.dialog
      .open(DeleteComponent, {
        data: {
          service: this.configService,
          id: element.ID,
        },
        width: "60%",
      })
      .afterClosed()
      .subscribe(() => {
        this.getAllCommon();
      });
  }

  AddConfiguration() {
    this.dialog
      .open(UpdateConfigurationComponent, {
        data: {},
        width: "95%",
        height: "95%",
      })
      .afterClosed()
      .subscribe(() => {
        //this.getAllCommon();
      });
  }

  InstrumentConfiguration(): void {
    this.dialog.open(InstrumentConfigurationComponent, {
      width: "80%",
    });
  }
}
