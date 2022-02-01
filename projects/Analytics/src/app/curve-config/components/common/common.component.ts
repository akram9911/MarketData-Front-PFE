import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { UpdateCommonComponent } from "../../dialogs/update-common/update-common.component";
import { SWAP_CURVE_TYPES } from "../../models/swap-configuration.model";
import { CurveConfigFolderService } from "../../services/curve-config-folder.service";
import { DeskService } from "../../services/desk.service";

@Component({
  selector: "app-common",
  templateUrl: "./common.component.html",
  styleUrls: ["./common.component.scss"],
})
export class CommonComponent implements OnInit {
  isLoadingResults = false;
  desks = [];
  folders = [];

  constructor(
    private dialog: MatDialog,
    private sss: SidebarStateService,
    private deskService: DeskService,
    private folderService: CurveConfigFolderService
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
  }

  Types = ["Desk", "Folder"];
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
          service: type == "Desk" ? this.deskService : this.folderService,
          id: element.ID,
        },
        width: "60%",
      })
      .afterClosed()
      .subscribe(() => {
        this.getAllCommon();
      });
  }
}
