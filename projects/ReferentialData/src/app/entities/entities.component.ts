import { Component, OnInit, ViewChild } from "@angular/core";
import * as Titles from "../../../../../src/app/core/common/strings";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog,
  MatSnackBar
} from "@angular/material";
import { BasicModel } from "../common/models/basic-model.model";
import { ExportType } from "mat-table-exporter";
import { EntityService } from "./services/entity.service";
import { Title } from "@angular/platform-browser";
import {
  Issuer,
  Guarantor,
  CentralizingAgent
} from "../common/models/common-models.model";
import { HttpHeaders } from "@angular/common/http";
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { DEFAULT_PAGE_SIZE } from 'src/app/core/common/consts';

import { DetailsComponent } from './dialogs/details/details.component';
import { AddComponent } from './dialogs/add/add.component';
import { AuditComponent } from './dialogs/audit/audit.component';
import { EntityType } from 'src/app/core/models/enums/entity-type.enum';
import { DeleteComponent } from './dialogs/delete/delete.component';
import { EditComponent } from './dialogs/edit/edit.component';
import { EntitiesFactory } from './services/entity-factory';



@Component({
  selector: "app-entities",
  templateUrl: "./entities.component.html",
  styleUrls: ["./entities.component.scss"]
})
export class EntitiesComponent implements OnInit {
  title = Titles.EntitiesTitle;
  /**
   * Mat Table DataSource
   */
  listData;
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
  displayedColumns: string[] = [ "Name", "Description", "Operations"];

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

  selectedEntity = EntityType.Issuer;
  entities = EntityType

  _entityService : EntityService<any>

  constructor(
    private _entityFactory: EntitiesFactory,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService
  ) {}

  ngOnInit() {
    this.titleService.setTitle("CDG Capital - " + this.title);
    this.getPagedList(null);
    this._sss.setIsNavDisabled(false)
    this._entityService = this._entityFactory.Get(this.selectedEntity)
  }

  /**
   * Get paginated result set of BAM Curve.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this._entityService = this._entityFactory.Get(this.selectedEntity)
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._entityService
    .GetPagedList(this.pageIndex(), this.pageSize)
    .subscribe(
      res => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource<Issuer>(res.body);
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.updateLength(res.headers);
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
      this._entityService.Count().subscribe(data => {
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


  applyFilter(value){
    this.listData.filter = value.trim().toLowerCase();
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: any) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element,
        entityType: this.selectedEntity
      },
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
  Audit(element: any) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: {
        element: element,
        entityType: this.selectedEntity
      },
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
  Edit(element: any) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: {
        element: element,
        entityType: this.selectedEntity
      },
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
  Delete(element: any) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
        element: element,
        entityType: this.selectedEntity
      },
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
      data: {
        entityType: this.selectedEntity
      },
      width: "40%"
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
