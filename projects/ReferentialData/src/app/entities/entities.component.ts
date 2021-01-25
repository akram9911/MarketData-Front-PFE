import { Component, OnInit, ViewChild } from "@angular/core";
import * as Titles from "../../../../../src/app/core/common/strings";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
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
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { EntitiesFactory } from "./services/entity-factory";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { takeUntil } from "rxjs/operators";
import { ExcelService } from "src/app/core/services/excel.service";
import { EntityType } from "../common/enums/entity-type.enum";
import { ActivatedRoute } from "@angular/router";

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
    private _sss: SidebarStateService,
    private _excelService: ExcelService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.EntitiesTitle;
    this.displayedColumns = this.columns = [
      "ShortName",
      "Description",
      "Operations",
    ];
    this.SEARCH_CONTRAINT = () => {
      return false;
    };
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
    super.getPagedList(event);
    this._entityService = this._entityFactory.Get(this.selectedEntity);
    this._entityService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.listData.data = res.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(res.headers, this._entityService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  Export() {
    this._entityService.GetAll().subscribe((res) => {
      this._excelService.exportAsExcelFile(
        res.map((x) => {
          return {
            ID: x.ID,
            ShortName: x.ShortName,
            Description: x.Description,
            Code: x.Code,
          };
        }),
        this.title
      );
    });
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
