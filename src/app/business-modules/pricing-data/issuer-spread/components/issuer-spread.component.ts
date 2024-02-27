import { Component, OnInit } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { IssuerSpreadService } from "../services/issuer-spread.service";
import * as Titles from "../../common/strings";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { IssuerSpread } from "../models/issuer-spread.model";
import { UpdateComponent } from "./dialogs/update/update.component";

@Component({
  selector: "app-issuer-spread",
  templateUrl: "./issuer-spread.component.html",
  styleUrls: ["./issuer-spread.component.scss"],
})
export class IssuerSpreadComponent extends PswCRUDComponent {
  constructor(
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    route: ActivatedRoute,
    private issuerSpreadService: IssuerSpreadService
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.issuerSpreadsTitle;
    this.displayedColumns = this.columns = ["Operations"];
    this.expanded = true;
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
    this.issuerSpreadService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this.issuerSpreadService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  Add(): void {
    super.Dialog(
      {
        update: false,
      },
      UpdateComponent,
      (res: DialogResponse) => {
        if (res.status == DialogResponseStatus.Success) {
          this.pagination(null);
          this.snackBarNotification.open("Element added successfully !", "Ok", {
            duration: 1000,
          });
        }
      }
    );
  }
  Edit(element: IssuerSpread): void {
    super.Dialog(
      {
        element,
        update: false,
      },
      UpdateComponent,
      (res: DialogResponse) => {
        if (res.status == DialogResponseStatus.Success) {
          this.pagination(null);
          this.snackBarNotification.open(
            "Element has been updated successfully !",
            "Ok",
            { duration: 1000 }
          );
        }
      }
    );
  }

  Delete(model: IssuerSpread): void {
    super.Dialog(
      { id: model.ID, service: this.issuerSpreadService },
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
