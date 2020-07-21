import { Component, OnInit, ViewChild } from '@angular/core';
import * as Titles from "src/app/core/common/strings";
import { HolidayRule } from './models/holiday-rule.model';
import { MatTableDataSource, MatPaginator, MatSort, PageEvent, MatDialog } from '@angular/material';
import { DEFAULT_PAGE_SIZE } from 'src/app/core/common/consts';
import { ExportType } from 'mat-table-exporter';
import { HolidaysRuleService } from './services/holidays-rule.service';
import { Title } from '@angular/platform-browser';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { HttpHeaders } from '@angular/common/http';
import { HolidayRecurrenceMap } from 'src/app/core/models/enums/holiday-recurrence.enum';
import { DetailsComponent } from './dialogs/details/details.component';
import { DeleteComponent } from './dialogs/delete/delete.component';
import { AddComponent } from './dialogs/add/add.component';
import { EditComponent } from './dialogs/edit/edit.component';
import { AuditComponent } from './dialogs/audit/audit.component';


@Component({
  selector: 'app-holidays-rule',
  templateUrl: './holidays-rule.component.html',
  styleUrls: ['./holidays-rule.component.scss']
})
export class HolidaysRuleComponent implements OnInit {

  title = Titles.HolidaysRulesConfigurationsTitle;
  /**
   * Mat Table DataSource
   */
  listData: MatTableDataSource<HolidayRule>;
  /**
   * Spinner running boolean flag
   */
  isLoadingResults: boolean = true;
  /**
   * Empty data boolean flag
   */
  isEmptyResults: boolean = false;
  /**
   * Displayed columns in the MAT Table
   */
  displayedColumns: string[] = [
    "Description",
    "StartDate",
    "EndDate",
    "Recurrence",
    "Calendar",
    "Operations"
  ];

  /**
   * Paginator view child
   */
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  /**
   * Sort view child
   */
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  length = 0;
  pageSize = DEFAULT_PAGE_SIZE;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;


  expanded: boolean = false;
  /**
   * Exporter Enum --PROD ISSUE
   */
  exportTypes = ExportType

  holidayRecurrenceMap = HolidayRecurrenceMap

 /**
  *  Equity Component Constructor
  * @param _bondService
  * @param titleService
  * @param dialog
  * @param snackBarNotification
  */
  constructor(
    private _holidayRuleService: HolidaysRuleService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss : SidebarStateService
  ) {}

  ngOnInit() {
    this.titleService.setTitle("CDG Capital - " + this.title);
    this.getPagedList(null);
    this._sss.setIsNavDisabled(false)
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
    this._holidayRuleService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .subscribe(
        response => {
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource(response.body);
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers);
        },
        err => {
          this.listData = new MatTableDataSource([]);
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  /**
   * update the count of the total list (for pagination usage)
   * @param headers
   */
  private updateLength(headers: HttpHeaders) {
    if (headers.has("X-Total-Count-Found")) {
      this.length = Number(headers.get("X-Total-Count-Found"));
    } else {
      this._holidayRuleService.Count().subscribe(data => {
        this.length = data;
      });
    }
  }

  /**
   * Update the pagination current index
   */
  private pageIndex(): number {
    if (this.paginator.pageIndex != null) {
      return this.paginator.pageIndex + 1;
    }
    return 1;
  }

  applyFilter(filterValue : string) {

    this.listData.filter = filterValue.trim().toLowerCase();

  }



  /**
   * Details Dialog
   * @param element
   */
  Details(element: HolidayRule) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data : element,
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: HolidayRule) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data : element,
      width: "80%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: HolidayRule) {
    const dialogRef = this.dialog.open(EditComponent, {
      data : element,
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: HolidayRule) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data : element,
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  /**
   * Add Dialog
   */
  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

}
