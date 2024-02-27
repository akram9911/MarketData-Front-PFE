import { Component } from "@angular/core";
import { Curve } from "../models/curve/curve.model";
import { CurveService } from "../services/curve/curve.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { FixingService } from "../services/fixing/fixing.service";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { ActivatedRoute } from "@angular/router";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";

@Component({
  selector: "app-configuration",
  templateUrl: "./configuration.component.html",
  styleUrls: ["./configuration.component.scss"],
})
export class ConfigurationComponent extends PswCRUDComponent {
  constructor(
    private _curveService: CurveService,
    private _fixingService: FixingService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private snackBarNotification: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Configuration";
    this.displayedColumns = this.columns = [
      "ChainRic",
      "Active",
      "TypeInterne",
      "Operations",
    ];
  }

  ngOnInit() {
    super.ngOnInit();
    this.getPagedList(null);
  }

  /**
   * Get paginated result set of BAM Curve.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._curveService.GetPagedList(this.pageIndex(), this.pageSize).subscribe(
      (response) => {
        this.isEmptyResults = false;
        this.listData.data = response.body;
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.updateLength(response.headers, this._curveService);
      },
      (err) => {
        this.listData.data = [];
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
    return event;
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: Curve) {}

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: Curve) {}

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: Curve) {}

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: Curve) {}

  /**
   * Add Dialog
   */
  Add() {}
}
