import { Component, OnInit, ViewChild } from "@angular/core";
import * as Titles from "../../../../../src/app/core/common/strings";
import { BasicModel } from "../common/models/basic-model.model";
import { ExportType } from "mat-table-exporter";
import { EntityService } from "./services/entity.service";
import { Title } from "@angular/platform-browser";
import {
  Issuer,
  Guarantor,
  CentralizingAgent,
} from "../common/models/common-models.model";
import { HttpHeaders } from "@angular/common/http";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";

import { DetailsComponent } from "./dialogs/details/details.component";
import { AddComponent } from "./dialogs/add/add.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { EntityType } from "src/app/core/models/enums/entity-type.enum";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { EntitiesFactory } from "./services/entity-factory";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { takeUntil } from "rxjs/operators";
import { MatDialog } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: "app-entities",
  templateUrl: "./entities.component.html",
  styleUrls: ["./entities.component.scss"],
})
export class EntitiesComponent extends BasicCRUDComponent {
  selectedEntity = EntityType.Issuer;
  entities = EntityType;
  _entityService: EntityService<any>;

  constructor(
    private _entityFactory: EntitiesFactory,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService
  ) {
    super(dialog, _sss, titleService, snackBarNotification);
    this.title = Titles.EntitiesTitle;
    this.displayedColumns = ["Name", "Description", "Operations"];
  }

  ngOnInit() {
    super.ngOnInit();
    this.getPagedList(null);
    this._entityService = this._entityFactory.Get(this.selectedEntity);
  }

  /**
   * Get paginated result set of BAM Curve.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this._entityService = this._entityFactory.Get(this.selectedEntity);
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._entityService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource<Issuer>(res.body);
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(res.headers, this._entityService);
        },
        (err) => {
          this.listData = new MatTableDataSource([]);
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  applyFilter(value) {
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
        entityType: this.selectedEntity,
      },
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
  Audit(element: any) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: {
        element: element,
        entityType: this.selectedEntity,
      },
      width: "80%",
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
  Edit(element: any) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: {
        element: element,
        entityType: this.selectedEntity,
      },
      width: "40%",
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
  Delete(element: any) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
        element: element,
        entityType: this.selectedEntity,
      },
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
      data: {
        entityType: this.selectedEntity,
      },
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }
}
