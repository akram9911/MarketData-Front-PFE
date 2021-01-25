import { Component, OnInit, ViewChild } from "@angular/core";
import { RequiredFields } from "./models/required-fields.model";
import * as Titles from "src/app/core/common/strings";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { RequiredFieldsService } from "./services/required-fields.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { HttpHeaders } from "@angular/common/http";
import { ExportType } from "mat-table-exporter";

import { AddComponent } from "./dialogs/add/add.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { takeUntil } from "rxjs/operators";
import { ExcelService } from "src/app/core/services/excel.service";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-required-fields",
  templateUrl: "./required-fields.component.html",
  styleUrls: ["./required-fields.component.scss"],
})
export class RequiredFieldsComponent extends BasicCRUDComponent {
  /**
   *  Equity Component Constructor
   * @param _bondService
   * @param titleService
   * @param dialog
   * @param snackBarNotification
   */
  constructor(
    private _requiredFieldService: RequiredFieldsService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private snackBarNotification: MatSnackBar,
    private _excelService: ExcelService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.RequiredFieldsConfigurationsTitle;
    this.displayedColumns = this.columns = [
      "SwiftCode.ShortName",
      "ExDate",
      "Price",
      "OptionPeriodStart",
      "OptionPeriodEnd",
      "NewIsin",
      "ParityIn",
      "ParityOut",
      "LastTradingDate",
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
    this._requiredFieldService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;

          this.updateLength(response.headers, this._requiredFieldService);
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
    this.listData.filter = filterValue;
  }

  Export() {
    this._requiredFieldService.GetPagedList(1,999).subscribe((res) => {
      console.log(res)
      this._excelService.exportAsExcelFile(
        res.body.map((x) => {
          return {
            ID: x.ID,
            SwiftCode: x.SwiftCode.ShortName,
            NewIsin : x.NewIsin,
            NewName : x.NewName,
            OldName : x.OldName,
            OptionPeriodStart : x.OptionPeriodStart,
            OptionPeriodEnd : x.OptionPeriodEnd,
            LastTradingDate : x.LastTradingDate,
            ExDate : x.ExDate,
            ParityIn : x.ParityIn,
            ParityOut : x.ParityOut,
            Price : x.Price,
          };
        }),
        'required_fields'
      );
    });
  }

  Audit(element: RequiredFields) {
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
  Edit(element: RequiredFields) {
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
  Delete(element: RequiredFields) {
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
