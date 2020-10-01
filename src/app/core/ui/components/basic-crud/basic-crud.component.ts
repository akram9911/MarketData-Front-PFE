import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { DEFAULT_PAGE_SIZE } from 'src/app/core/common/consts';
import { ExportType } from 'mat-table-exporter';
import { Title } from '@angular/platform-browser';
import { HttpHeaders } from '@angular/common/http';
import { DialogResponse, DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { Subject } from 'rxjs';
import { TerminateComponent } from '../terminate/terminate.component';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';


@Component({
  selector: 'app-basic-crud',
  template: 'NO UI'
})
export class BasicCRUDComponent extends TerminateComponent implements OnInit, OnDestroy{

  title: string = "";
  /**
   * Mat Table DataSource
   */
  listData : MatTableDataSource<any>;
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
  displayedColumns: string[] = [];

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
  exportTypes = ExportType;

  IsPagedComponent : boolean = true;


  DIALOG_CALLBACK = (res : DialogResponse) => {
    if(res){
      if(this.IsPagedComponent){
        this.getPagedList();
      }else{
        this.getAll();
      }
      this.ShowNotification(res.message)
    }
  }

  constructor(private _dialogService: MatDialog,
    private _ssService: SidebarStateService,
    private _titleService : Title,
    private _snackbar : MatSnackBar) {
      super();
    }


  ngOnInit() {
    this._ssService.setIsNavDisabled(false);
    this._titleService.setTitle(`CDG Capital - ${this.title}`)
  }


  getPagedList(event?: PageEvent) { }

  getAll(){ }


  applyFilter(filterValue) {
    this.listData.filter = filterValue.trim().toLowerCase();
  }


  /**
   * update the count of the total list (for pagination usage)
   * @param headers
   */
  protected updateLength(headers: HttpHeaders, service) {
    if (headers.has("X-Total-Count-Found")) {
      this.length = Number(headers.get("X-Total-Count-Found"));
    } else {
      service.Count().subscribe(data => {
        this.length = data;
      });
    }
  }

  /**
   * Update the pagination current index
   */
  protected pageIndex(): number {
    if (this.paginator.pageIndex != null) {
      return this.paginator.pageIndex + 1;
    }
    return 1;
  }


  Dialog(data : any , dialog , result_callback ,width = "40%",height = null){
    const dialogRef = this._dialogService.open(dialog, {
      data,
      width,
      height,
      autoFocus: false,
      maxHeight: '90vh'
    });
    dialogRef.afterClosed().subscribe(result_callback || this.DIALOG_CALLBACK);
  }


   /**
   * Show toast alert
   * @param message
   */
  ShowNotification(message) {
    this._snackbar.open(message, "Ok", {
      duration: 3000
    });
  }


}
