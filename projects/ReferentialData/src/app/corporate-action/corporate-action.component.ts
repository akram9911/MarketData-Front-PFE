import { Component, OnInit, ViewChild } from '@angular/core';
import { CorporateAction } from './models/corporate-action.model';
import { HttpHeaders } from '@angular/common/http';
import { MatTableDataSource, MatDialog, MatSnackBar, PageEvent, MatSort, MatPaginator } from '@angular/material';
import { CorporateActionService } from './services/corporate-action.service';
import { Title } from '@angular/platform-browser';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { ExportType } from 'mat-table-exporter';
import * as Titles from "src/app/core/common/strings";
import { DEFAULT_PAGE_SIZE } from 'src/app/core/common/consts';
import { DetailsComponent } from './dialogs/details/details.component';
import { CorporateActionSearchCriteria } from './models/search/corporate-action-search-criteria.model';
import { CurrenciesService, CorpActionTypesService, SwiftCodesService } from '../basic/services/basic.service';
import { Currency, SwiftCode, CorpActionType } from '../common/models/common-models.model';
import { AddComponent } from './dialogs/add/add.component';
import { EditComponent } from './dialogs/edit/edit.component';
import { AuditComponent } from './dialogs/audit/audit.component';
import { DeleteComponent } from './dialogs/delete/delete.component';
import { SORTSTRING } from 'src/app/core/common/helpers/helpers';
import { FormControl } from '@angular/forms';


@Component({
  selector: 'app-corporate-action',
  templateUrl: './corporate-action.component.html',
  styleUrls: ['./corporate-action.component.scss']
})
export class CorporateActionComponent implements OnInit {

  title = Titles.CorporateActionsTitle;
  /**
   * Mat Table DataSource
   */
  listData: MatTableDataSource<CorporateAction>;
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
    "SwiftCode",
    "CorporateActionType",
    "Currency",
    "ISIN",
    "ExDate",
    "RecordDate",
    "PaymentDate",
    "Price",
    "Operations"
  ];

  //Search
  searchCriteria : CorporateActionSearchCriteria
  currencies : Currency[] = []
  swiftCodes : SwiftCode[] = []
  corpActionTypes : CorpActionType[] = []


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

  searchIsinControl = new FormControl("")
  isins: string[];

 /**
  *  Equity Component Constructor
  * @param _bondService
  * @param titleService
  * @param dialog
  * @param snackBarNotification
  */
  constructor(
    private _ostService: CorporateActionService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss : SidebarStateService,
    private _currencyService : CurrenciesService,
    private _corpActionTypeService : CorpActionTypesService,
    private _swiftCodeService : SwiftCodesService
  ) {}

  ngOnInit() {
    this.titleService.setTitle("CDG Capital - " + this.title);
    this.getPagedList(null);
    this.searchCriteria = new CorporateActionSearchCriteria()
    this.fillSearchLists()
    this._sss.setIsNavDisabled(false)
    this.searchIsinControl.valueChanges.subscribe(v => {
      this._ostService.AutoCompleteISIN(v).subscribe(res => {
        this.isins = res
      })
   })
  }

  fillSearchLists(){
    this._currencyService.getAll().subscribe(res => {
      this.currencies = res
    })
    this._corpActionTypeService.getAll().subscribe(res =>  {
      this.corpActionTypes = res
    })
    this._swiftCodeService.getAll().subscribe(res => {
      this.swiftCodes = res.sort(SORTSTRING)
    })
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
    this._ostService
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
      this._ostService.Count().subscribe(data => {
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

  applySearchCriteria(){
    this.isLoadingResults = true
    this.searchCriteria.CorporateAction.UnderlyingSecurityIsin  = this.searchIsinControl.value
    this._ostService.Search(this.searchCriteria).subscribe(res => {
      this.isEmptyResults = false;
          this.listData = new MatTableDataSource(res);
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.length = res.length
    },
    err => {
      this.listData = new MatTableDataSource([]);
          this.isEmptyResults = true;
          this.isLoadingResults = false;
    })
  }



  /**
   * Details Dialog
   * @param element
   */
  Details(element: CorporateAction) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: element,
      width: "80%"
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
  Audit(element: CorporateAction) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: element,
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
  Edit(element: CorporateAction) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: element,
      width: "80%"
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
  Delete(element: CorporateAction) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: element,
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
      width: "80%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  /**
   * Show toast alert
   * @param message
   */
  showNotification(message) {
    this.snackBarNotification.open(message, "Ok", {
      duration: 3000
    });
  }

}
