import { Component, OnInit, ViewChild } from "@angular/core";
import * as Titles from "src/app/core/common/strings";
import { HolidayRule } from "./models/holiday-rule.model";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { ExportType } from "mat-table-exporter";
import { HolidaysRuleService } from "./services/holidays-rule.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { HttpHeaders } from "@angular/common/http";
import { HolidayRecurrenceMap } from "projects/ReferentialData/src/app/common/enums/holiday-recurrence.enum";
import { DetailsComponent } from "./dialogs/details/details.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { AddComponent } from "./dialogs/add/add.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { takeUntil } from "rxjs/operators";
import { ExcelService } from "src/app/core/services/excel.service";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-holidays-rule",
  templateUrl: "./holidays-rule.component.html",
  styleUrls: ["./holidays-rule.component.scss"],
})
export class HolidaysRuleComponent extends BasicCRUDComponent {
  holidayRecurrenceMap = HolidayRecurrenceMap;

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
    private _sss: SidebarStateService,
    private snackBarNotification: MatSnackBar,
    private _excelService: ExcelService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.HolidaysRulesConfigurationsTitle;
    this.displayedColumns = this.columns = [
      "Description",
      "StartDate",
      "EndDate",
      "HolidayRecurrence",
      "Calendar.ShortName",
      "Operations",
    ];
    this.SEARCH_CONTRAINT = () => {
      return false;
    };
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
    this._holidayRuleService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._holidayRuleService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  applyFilter(filterValue: string) {
    this.listData.filter = filterValue.trim().toLowerCase();
  }

  Export() {
    this._holidayRuleService.GetPagedList(1,999).subscribe((res) => {
      this._excelService.exportAsExcelFile(
        res.body.map((x) => {
          return {
            ID: x.ID,
            Description: x.Description,
            Calendar: x.Calendar.ShortName,
            HolidayRecurrence: x.HolidayRecurrence,
            StartDate : x.StartDate,
            EndDate : x.EndDate
          };
        }),
        'Holiday_rules'
      );
    });
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: HolidayRule) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: element,
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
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
      data: element,
      width: "80%",height : "80%"
    });

    dialogRef.afterClosed().subscribe((result) => {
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
      data: element,
      width: "40%",height : "80%"
    });

    dialogRef.afterClosed().subscribe((result) => {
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
      data: element,
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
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
      width: "40%",height : "80%"
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }
}
