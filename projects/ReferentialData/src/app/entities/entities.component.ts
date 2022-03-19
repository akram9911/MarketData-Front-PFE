import { Component } from "@angular/core";
import * as Titles from "../common/strings";
import { MatDialog } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { PageEvent } from "@angular/material/paginator";
import { EntityService } from "./services/entity.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DetailsComponent } from "./dialogs/details/details.component";
import { AddComponent } from "./dialogs/add/add.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { EntitiesFactory } from "./services/entity-factory";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { takeUntil } from "rxjs/operators";
import { ExcelService } from "src/app/core/services/excel.service";
import { EntityType, EntityTypeMap } from "../common/enums/entity-type.enum";
import { ActivatedRoute } from "@angular/router";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_DELETED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
  NOTIFICATION_RESTORED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { EntitiesAuditFactory } from "./services/audit/entities-audit-factory";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { AuditLabelService } from "src/app/core/resolvers/audit-resolver.resolver";
import { environment } from "src/environments/environment";
import { CONSTS } from "src/environments/environment.consts";

@Component({
  selector: "app-entities",
  templateUrl: "./entities.component.html",
  styleUrls: ["./entities.component.scss"],
})
export class EntitiesComponent extends PswCRUDComponent {
  selectedEntity = EntityType.Issuer;
  entities = EntityType;
  _entityService: EntityService<any>;
  _entityAuditService;

  constructor(
    private _entityFactory: EntitiesFactory,
    private _entityAuditFactory: EntitiesAuditFactory,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    private _excelService: ExcelService,
    route: ActivatedRoute,
    private auditLabelService: AuditLabelService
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
    this._entityAuditService = this._entityAuditFactory.GetAudit(
      this.selectedEntity
    );
    this.getAuditLabels();
    if(this.selectedEntity === EntityType.Issuer){
      this.displayedColumns = this.columns = [
        "ShortName",
        "Description",
        "Code",
        "Sector",
        "EconomicAgent",
        "Operations",
      ];
    }else{
      this.displayedColumns = this.columns = [
        "ShortName",
        "Description",
        "Operations",
      ];
    }

  }

  getAuditLabels(): void {
    this.auditLabelService
    .GetAll(
      CONSTS.REFERENTIAL_PROJECT_NAME,
        EntityTypeMap.get(this.selectedEntity) +
        "Audit"
    )
    .subscribe(
      (res) => {
        this.auditLabels = res;
      },
      (err) => {
        this.auditLabels = [];
      }
    );
  }

  /**
   * Get paginated result set of BAM Curve.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    super.getPagedList(event);
    if(this.selectedEntity === EntityType.Issuer){
      this.displayedColumns = this.columns = [
        "ShortName",
        "Description",
        "Code",
        "Sector",
        "EconomicAgent",
        "Operations",
      ];
    }else{
      this.displayedColumns = this.columns = [
        "ShortName",
        "Description",
        "Operations",
      ];
    }
    this._entityService = this._entityFactory.Get(this.selectedEntity);
    this.getAuditLabels();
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
    super.Dialog(
      {
        element,
        entityType: this.selectedEntity,
      },
      DetailsComponent,
      (result) => {
        //
      },
      "40%"
    );
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: any) {
    super.Dialog(
      {
        allColumns: this.auditLabels,
        initialColumns: this.auditLabels.slice(0, 6),
        service: this._entityAuditService,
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
          // this.ShowNotification(result.message)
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
        element,
        entityType: this.selectedEntity,
      },
      EditComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "40%"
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
        service: this._entityService,
      },
      DeleteComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  /**
   * Add Dialog
   */
  Add() {
    super.Dialog(
      {
        entityType: this.selectedEntity,
      },
      AddComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }
}
