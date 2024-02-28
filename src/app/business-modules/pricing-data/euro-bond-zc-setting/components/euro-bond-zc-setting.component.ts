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
import { EuroBondZcSettingService } from "../services/euro-bond-zc-setting.service";

@Component({
  selector: 'app-euro-bond-zc-setting',
  templateUrl: './euro-bond-zc-setting.component.html',
  styleUrls: ['./euro-bond-zc-setting.component.scss']
})
export class EuroBondZcSettingComponent extends PswCRUDComponent {
  constructor(
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    route: ActivatedRoute,
    private euroBondZcSettingService: EuroBondZcSettingService
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Euro Bonds Zc settings";
    this.displayedColumns = this.columns = [
      "Isin",
      "Name",
      "MaturityDate",
      "CouponRate",
      "IssuedAmount",
      "CurveMaturity",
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
    this.euroBondZcSettingService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this.euroBondZcSettingService);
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
          // this.pagination(null);
          this.getPagedList(null);
          this.snackBarNotification.open(
            "Element has been updated successfully ! ",
            "Ok",
            { duration: 1000 }
          );
        }
      },"60%",true
    );
  }

  Delete(element) {
    super.Dialog(
      { id: element.ID, service: this.euroBondZcSettingService },
      DeleteComponent,
      (res: DialogResponse) => {
        if (res.status == DialogResponseStatus.Success) {
          // this.pagination(null);
          this.getPagedList(null);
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
