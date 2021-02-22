import { PSWTableDataSource } from "src/app/core/extensions/PSWTableDataSource";
import {
  AfterViewInit,
  Component,
  HostListener,
  OnDestroy,
  OnInit,
  ViewChild,
} from "@angular/core";
import {
  MatDialog,
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatSnackBar,
} from "@angular/material";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { ExportType } from "mat-table-exporter";
import { Title } from "@angular/platform-browser";
import { HttpHeaders } from "@angular/common/http";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { Subject } from "rxjs";
import { TerminateComponent } from "../terminate/terminate.component";
import * as _ from "lodash";
import { LabelConfigService } from "../label-config/services/label-config.service";
import { LabelConfig } from "../label-config/models/label-config.model";
import { ActivatedRoute } from "@angular/router";
import { Field } from "../export-dialog/export-dialog.component";

/**
 * This is the Generic CRUD Compoenents with the major lifecycle hooks implements accordignly to the needs of PSW.
 * It has no UI nor StyleSheet.
 */
@Component({
  selector: "app-basic-crud",
  template: "NO UI",
})
export class BasicCRUDComponent
  extends TerminateComponent
  implements OnInit, OnDestroy, AfterViewInit {
  title: string = "";
  /**
   * Mat Table DataSource
   */
  listData: MatTableDataSource<any>;
  /**
   * Spinner running boolean flag
   */
  isLoadingResults: boolean = true;
  /**
   * Empty data boolean flag
   */
  isEmptyResults: boolean = false;
  /**
   * Spinner Export boolean flag
   */
  downloadLoading: boolean = false;
  /**
   * Displayed columns in the MAT Table
   */
  displayedColumns: string[] = [];

  /**
   * Displayed columns in the MAT Table
   */
  columns: string[] = [];

  /**
   * Paginator view child
   */
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  /**
   * Sort view child
   */
  @ViewChild(MatSort, { static: false }) sort: MatSort;

  /**
   * DataTable page data length
   */
  length = 0;
  /**
   * DataTable page data size
   */
  pageSize = DEFAULT_PAGE_SIZE;
  /**
   * DataTable page size options
   */
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  /**
   * DataTable page event
   */
  pageEvent: PageEvent;
  /**
   * Search accordion expanded flag
   */
  expanded: boolean = false;
  /**
   * Graph accordion expanded flag
   */
  graphExpanded: boolean = false;
  /**
   * Exporter Enum --PROD ISSUE
   */
  exportTypes = ExportType;
  /**
   * Paged component flag for dialog callbacks condition to call wether getPagedList or getAll
   */
  IsPagedComponent: boolean = true;
  /*
   * Labels for display & export
   */
  labels: LabelConfig[] = [];
  auditLabels : string[] = []
  /**
   * Dialog Default Callback
   */
  DIALOG_CALLBACK = (res: DialogResponse) => {
    if (res) {
      if (this.IsPagedComponent) {
        this.getPagedList();
      } else {
        this.getAll();
      }
      this.ShowNotification(res.message);
    }
  };

  SEARCH_CONTRAINT;

  /**
   * Component Constructor
   * @param _dialogService
   * @param _ssSer vice
   * @param _titleService
   * @param _snackbar
   */
  constructor(
    private _dialogService: MatDialog,
    private _ssService: SidebarStateService,
    private _titleService: Title,
    private _snackbar: MatSnackBar,
    protected route: ActivatedRoute
  ) {
    super();
  }
  /**
   * OnInit Implementation
   */
  ngOnInit() {
    this._ssService.setIsNavDisabled(false);
    this._titleService.setTitle(`CDG Capital - ${this.title}`);
    this.labels = this.route.snapshot.data["labels"];
    this.auditLabels = this.route.snapshot.data["auditLabels"];
  }
  /**
   * AfterViewInit Implementation
   */
  ngAfterViewInit(): void {
    this.listData = new PSWTableDataSource([], this.sort);
  }

  @HostListener("window:resize", ["$event"])
  onResize(event) {
    if (event.target.innerWidth < 950) {
      if (this.displayedColumns.length > 5) {
        this.displayedColumns = this.displayedColumns.slice(0, 4);
        this.displayedColumns.push("Operations");
      }
    } else {
      this.displayedColumns = this.columns;
    }
  }

  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    } else {
      this.pageSize = DEFAULT_PAGE_SIZE;
    }
  }

  getAll() {
    this.isLoadingResults = true;
  }

  applySearchCriteria(event?: PageEvent, firstCallIndex = null) {
    this.isLoadingResults = true;
    if (firstCallIndex != null) {
      this.paginator.pageIndex = 0;
    }
    if (event != null) {
      this.pageSize = event.pageSize;
    }
  }

  pagination(event?: PageEvent) {
    if (this.SEARCH_CONTRAINT()) {
      this.applySearchCriteria(event);
    } else {
      if (this.IsPagedComponent) {
        this.getPagedList(event);
      } else {
        this.getAll();
      }
    }
    return event;
  }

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
      this.pageSizeOptions.concat(this.length);
    } else {
      service.Count().subscribe((data) => {
        this.length = data;
        this.pageSizeOptions.concat(this.length);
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

  groupLabels(baseModel: string, subModel : string  = null) {
    if (baseModel != "") {
      const groups = this.labels
        .filter((x) => x.BaseModel.Name == baseModel && x.BaseModel.Description === subModel)
        .reduce((groups, curr) => {
          if (!groups[curr.Group]) {
            groups[curr.Group] = {
              Label: curr.Group,
              Fields: [],
            };
          }
          groups[curr.Group].Fields.push({
            FieldName: curr.Name,
            Label: curr.DisplayName,
            IsChecked: curr.IsChecked,
          } as Field);
          return groups;
        }, []);

      return Object.keys(groups).map((group) => {
        return {
          Label: group,
          Fields: groups[group].Fields,
        };
      });
    }
  }

  Dialog(
    data: any,
    dialog,
    result_callback,
    width = "40%",
    height = null,
    disableClose = false
  ) {
    const dialogRef = this._dialogService.open(dialog, {
      data,
      width,
      height,
      autoFocus: false,
      maxHeight: "90vh",
      disableClose: false,
    });
    dialogRef.afterClosed().subscribe(result_callback || this.DIALOG_CALLBACK);
  }

  /**
   * Show toast alert
   * @param message
   */
  ShowNotification(message) {
    this._snackbar.open(message, "Ok", {
      duration: 3000,
    });
  }
}
