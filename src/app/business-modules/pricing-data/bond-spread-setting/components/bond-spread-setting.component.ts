import { Component, OnInit } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { UpdateComponent } from "./dialogs/update/update.component";
import { BondSpreadSettingService } from "../services/bond-spread-setting.service";

@Component({
  selector: "app-bond-spread-setting",
  templateUrl: "./bond-spread-setting.component.html",
  styleUrls: ["./bond-spread-setting.component.scss"],
})
export class BondSpreadSettingComponent extends PswCRUDComponent {
  constructor(
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    route: ActivatedRoute,
    private bondSpreadSettingService: BondSpreadSettingService
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Bond Pricing Spread";
    this.displayedColumns = this.columns = [
      "Isin",
      "Name",
      "Issuer",
      "ValueDate",
      "Spread",
      "Operations",
    ];
    this.expanded = false;
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.getPagedList(null);
  }

  getPagedList(event: PageEvent): PageEvent {
    super.getPagedList(event);
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this.bondSpreadSettingService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this.bondSpreadSettingService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  Update(element = null, update = false) {
    super.Dialog(
      { element, update },
      UpdateComponent,
      (res: DialogResponse) => {
        if (res.status == DialogResponseStatus.Success) {
          this.pagination(null);
          this.snackBarNotification.open(
            "Element has been deleted successfully ! ",
            "Ok",
            { duration: 1000 }
          );
        }
      },"60%",true
    );
  }

  Delete(element) {
    super.Dialog(
      { id: element.ID, service: this.bondSpreadSettingService },
      DeleteComponent,
      (res: DialogResponse) => {
        if (res.status == DialogResponseStatus.Success) {
          this.pagination(null);
          this.snackBarNotification.open(
            "Element has been deleted successfully ! ",
            "Ok",
            { duration: 1000 }
          );
        }
      }
    );
  }
}
