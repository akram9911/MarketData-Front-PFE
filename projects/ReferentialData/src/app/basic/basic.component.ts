import { Component, OnInit, ViewChild } from "@angular/core";
import { BasicService } from "./services/basic.service";
import {
  BasicServiceFactory,
  BasicTypes,
  BasicTypesMap,
} from "./services/basic-factory";
import { ActivatedRoute } from "@angular/router";
import {
  MatPaginator,
  MatSort,
  PageEvent,
  MatTableDataSource,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
import { ExportType } from "mat-table-exporter";
import { BasicModel } from "../common/models/basic-model.model";
import { HttpHeaders } from "@angular/common/http";
import { DetailsComponent } from "./dialogs/details/details.component";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { AddComponent } from "./dialogs/add/add.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { Title } from "@angular/platform-browser";
import { takeUntil } from "rxjs/operators";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_DELETED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
  NOTIFICATION_RESTORED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { ExcelService } from "src/app/core/services/excel.service";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { BasicAuditService } from "./services/audit/basic-audit.service";
import { BasicAuditServiceFactory } from "./services/audit/basic_audit-factory";
import { AuditLabelService } from "src/app/core/resolvers/audit-resolver.resolver";
import { environment } from "src/environments/environment";

@Component({
  selector: "app-basic",
  templateUrl: "./basic.component.html",
  styleUrls: ["./basic.component.scss"],
})
export class BasicComponent extends BasicCRUDComponent {
  _basicService: BasicService;
  _basicAuditService;
  _basicType: BasicTypes;
  _basicTypesNames = BasicTypesMap;

  constructor(
    private _serviceFactory: BasicServiceFactory,
    private _serviceAuditFactory: BasicAuditServiceFactory,
    route: ActivatedRoute,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    private _excelService: ExcelService,
    private auditLabelService: AuditLabelService
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Common";
    this.displayedColumns = this.columns = [
      "ID",
      "ShortName",
      "Description",
      "Operations",
    ];
    this.SEARCH_CONTRAINT = () => {
      return false;
    };
  }

  ngOnInit() {
    //base ngOnInit
    super.ngOnInit();

    this.route.paramMap.subscribe((params) => {
      this._basicType = +params.get("type");
      this.title = this._basicTypesNames.get(this._basicType);
      this.auditLabelService
        .GetAll(
          environment.REFERENTIAL_API_URL +
            "/Configs/Properties?entity=" +
            this.title +
            "Audit"
        )
        .subscribe(
          (res) => {
            this.auditLabels = res;
          },
          (err) => {
            //Raise an error
            this.auditLabels = [];
          }
        );
      this._basicService = this._serviceFactory.Get(this._basicType);
      this._basicAuditService = this._serviceAuditFactory.Get(this._basicType);
      if (this._basicService) {
        this.getPagedList(null);
      }
    });
  }

  getPagedList(event?: PageEvent) {
    super.getPagedList(event);
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._basicService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource<BasicModel>(res.body);
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(res.headers, this._basicService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
  }

  Export() {
    this._basicService.getAll().subscribe((res) => {
      this._excelService.exportAsExcelFile(
        res.map((x) => {
          return {
            ID: x.ID,
            ShortName: x.ShortName,
            Description: x.Description,
          };
        }),
        this.title
      );
    });
  }

  Details(element: any) {
    super.Dialog(
      {
        element: element,
        title: this.title,
        type: this._basicType,
      },
      DetailsComponent,
      (result) => {
        if (result === 1) {
          this.getPagedList(null);
        }
      }
    );
  }

  Audit(element: any) {
    super.Dialog(
      {
        allColumns: this.auditLabels,
        initialColumns: this.auditLabels.slice(0, 6),
        service: this._basicAuditService,
        id: element.ID,
        title: this.title,
      },
      AuditComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_RESTORED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "90%"
    );
  }

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: any) {
    super.Dialog(
      {
        element: element,
        title: this.title,
        type: this._basicType,
      },
      EditComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
          this.getPagedList(null);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      }
    );
  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: any) {
    super.Dialog(
      {
        id: element.ID,
        service: this._basicService,
      },
      DeleteComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
          this.getPagedList(null);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      }
    );
  }

  Add() {
    super.Dialog(
      { title: this.title, type: this._basicType },
      AddComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
          this.getPagedList(null);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      }
    );
  }
}
