import { Component, OnInit } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { UpdateCommonComponent } from "../../dialogs/update-common/update-common.component";
import { SWAP_CURVE_TYPES } from "../../models/swap-configuration.model";
import { CurveConfigFolderService } from "../../services/curve-config-folder.service";
import { DeskService } from "../../services/desk.service";
import { TenorConfigComponent } from "./dialogs/tenor-config/tenor-config.component";
import { TenorConfigService } from "../curve-tenor-config/services/tenor-config.service";
import { CurveResultService } from "../curve-type-config/services/curve-result.service";
import { UpdateCurveTypeConfigComponent } from "./dialogs/update-curve-type-config/update-curve-type-config.component";

@Component({
  selector: "app-common",
  templateUrl: "./common.component.html",
  styleUrls: ["./common.component.scss"],
})
export class CommonComponent implements OnInit {
  isLoadingResults = false;
  desks = [];
  folders = [];
  tenors = [];
  curves = [];

  curvesDiplayColumns = [
    "Name",
    "Currency",
    "CurveType",
    "Origin",
    "Operations",
  ];

  constructor(
    private dialog: MatDialog,
    private sss: SidebarStateService,
    private deskService: DeskService,
    private folderService: CurveConfigFolderService,
    private tenorService: TenorConfigService,
    private curveResultService: CurveResultService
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

    this.folderService.GetAll().subscribe(
      (res) => {
        this.folders = res;
      },
      (err) => {
        this.folders = [];
      }
    );

    this.tenorService.GetAll().subscribe(
      (res) => {
        this.tenors = res;
      },
      (err) => {
        this.tenors = [];
      }
    );

    this.curveResultService.GetAll().subscribe(
      (res) => {
        this.curves = res;
      },
      (err) => {
        this.curves = [];
      }
    );
  }

  Types = ["Desk", "Folder", "Tenor", "Curves"];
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
          service: this.getService(type),
          id: element.ID,
        },
        width: "60%",
      })
      .afterClosed()
      .subscribe(() => {
        this.getAllCommon();
      });
  }

  UpdateTenors(element) {
    this.dialog.open(TenorConfigComponent, {
      data: element,
      width: "60%",
    });
  }

  UpdateCurve(element = null, update = false) {
    this.dialog
      .open(UpdateCurveTypeConfigComponent, {
        data: {
          element,
          update,
        },
        width: "60%",
      })
      .afterClosed()
      .subscribe((res) => {
        this.curveResultService.GetAll().subscribe((curves) => {
          this.curves = curves;
        });
      });
  }

  getService(type) {
    switch (type) {
      case "Desk":
        return this.deskService;
      case "Folder":
        return this.folderService;
      case "Tenor":
        return this.tenorService;
      case "Curve":
        return this.curveResultService;
    }
  }
}
