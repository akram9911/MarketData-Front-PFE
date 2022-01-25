import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { InstrumentConfigurationComponent } from "./components/instrument-configuration/instrument-configuration.component";
import { UpdateCommonComponent } from "./dialogs/update-common/update-common.component";
import { SWAP_CURVE_TYPES } from "./models/swap-configuration.model";
import { ConfigService } from "./services/config.service";
import { CurveConfigFolderService } from "./services/curve-config-folder.service";
import { DeskService } from "./services/desk.service";
import { FixingService } from "./services/fixing.service";

@Component({
  selector: "app-curve-config",
  templateUrl: "./curve-config.component.html",
  styleUrls: ["./curve-config.component.scss"],
})
export class CurveConfigComponent implements OnInit {
  isLoadingResults = false;
  desks = [];
  configurations = [];
  folders = [];
  fixings = [];

  swapCurveTypes = SWAP_CURVE_TYPES;
  swapCurveDisplayCols = [
    "ID",
    "Curve",
    "Currency",
    "IsBasedOnCustomFixing",
    "Operations",
  ];

  constructor(
    private dialog: MatDialog,
    private sss: SidebarStateService,
    private deskService: DeskService,
    private configService: ConfigService,
    private folderService: CurveConfigFolderService,
    private fixingService: FixingService
  ) {
    this.sss.setIsNavDisabled(false);
  }

  ngOnInit(): void {
    this.getAllCommon();
  }

  getAllCommon(): void {
    this.deskService.GetAll().subscribe(
      (res) => {
        this.desks = res;
      },
      (err) => {
        this.desks = [];
      }
    );

    this.configService.GetAll().subscribe(
      (res) => {
        this.configurations = res;
      },
      (err) => {
        this.configurations = [];
      }
    );
    this.folderService.GetAll().subscribe(
      (res) => {
        this.folders = res;
      },
      (err) => {
        this.folders = [];
      }
    );
    this.fixingService.GetAll().subscribe(
      (res) => {
        this.fixings = res;
      },
      (err) => {
        this.fixings = [];
      }
    );
  }

  Types = ["Desk", "Configuration", "Folder", "Fixing"];
  selectedType = "Desk";
  changeSelectedEntity(ev) {
    this.selectedType = this.Types[ev];
  }

  UpdateCommon(element, update, type): void {
    this.dialog
      .open(UpdateCommonComponent, {
        data: {
          element: element,
          type: type || this.selectedType,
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
          service:
            type == "Desk"
              ? this.deskService
              : type == "Configuration"
              ? this.configService
              : this.folderService,
          id: element.ID,
        },
        width: "60%",
      })
      .afterClosed()
      .subscribe(() => {
        this.getAllCommon();
      });
  }

  InstrumentConfiguration(): void {
    this.dialog.open(InstrumentConfigurationComponent, {
      width: "80%",
    });
  }
}
