import { Component, OnInit, ViewChild } from "@angular/core";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { AttachmentService } from "./services/project.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { Title } from "@angular/platform-browser";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { takeUntil } from "rxjs/operators";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-attachments",
  templateUrl: "./attachments.component.html",
  styleUrls: ["./attachments.component.scss"],
})
export class AttachmentComponent extends PswCRUDComponent {
  constructor(
    private _attachmentService: AttachmentService,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    private titleService: Title,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Attachments";
    this.displayedColumns = this.columns = [
      "Name",
      "Descriptive",
      "RequestID",
      "ResponseID",
      "Operations",
    ];
  }

  ngOnInit() {
    super.ngOnInit();
    this.getPagedList(null);
  }

  /**
   * Get paginated result set of Directions.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    super.getPagedList(event);

    this._attachmentService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._attachmentService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }
}
