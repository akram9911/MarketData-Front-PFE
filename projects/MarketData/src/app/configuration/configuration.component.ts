import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource, MatPaginator, MatSort, PageEvent, MatDialog, MatSnackBar } from '@angular/material';
import { Curve } from './models/curve/curve.model';
import { DEFAULT_PAGE_SIZE } from 'src/app/core/common/consts';
import { ExportType } from 'mat-table-exporter';
import { CurveService } from './services/curve/curve.service';
import { Title } from '@angular/platform-browser';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { HttpHeaders } from '@angular/common/http';
import { FixingService } from './services/fixing/fixing.service';
import { BasicCRUDComponent } from 'src/app/core/ui/components/basic-crud/basic-crud.component';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-configuration',
  templateUrl: './configuration.component.html',
  styleUrls: ['./configuration.component.scss']
})
export class ConfigurationComponent extends BasicCRUDComponent {

  constructor(
    private _curveService: CurveService,
    private _fixingService : FixingService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss : SidebarStateService,
    private snackBarNotification: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Configuration";
    this.displayedColumns = this.columns = [
      "ChainRic",
      "Active",
      "TypeInterne",
      "Operations"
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
    this._curveService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .subscribe(
        response => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._curveService);
        },
        err => {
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
  Details(element: Curve) {

  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: Curve) {

  }

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: Curve) {

  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: Curve) {

  }

  /**
   * Add Dialog
   */
  Add() {

  }
}
