import { Component, OnInit } from "@angular/core";
import { Title } from "@angular/platform-browser";
import { MatDialog as MatDialog } from "@angular/material/dialog";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { OpcvmSearchCriteria } from "../models/opcvm-search-criteria.model";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { MatSnackBar as MatSnackBar } from "@angular/material/snack-bar";
import { PageEvent as PageEvent } from "@angular/material/paginator";
import { VLOpcvmService } from "../services/opcvm.service";
import { takeUntil } from "rxjs/operators";
import { ExportDialogComponent, FIELDSNAMELIST_SUFFIX } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { CONSTS } from "src/environments/environment.consts";

@Component({
    selector: "app-opcvm",
    templateUrl: "./opcvm.component.html",
    styleUrls: ["./opcvm.component.scss"],
  })

export class OpcvmComponent extends PswCRUDComponent {
    searchCriteria: OpcvmSearchCriteria;
    searchForm: UntypedFormGroup;

    constructor(
      private _opcvmService: VLOpcvmService,
        private _sss: SidebarStateService,
        private dialog: MatDialog,
        private snackBarNotification: MatSnackBar,
        private titleService: Title,
        route: ActivatedRoute,
        private fb: UntypedFormBuilder
      ) {
        super(dialog, _sss, titleService, snackBarNotification, route);
        this.title = "VL OPCVM";
        this.displayedColumns = this.columns = [
            "Isin",
            "DateValue",
            "Value",
            "Funds",
            "Sensitivity",
            "Source",
          ];
        this.searchCriteria = new OpcvmSearchCriteria();
        this.SEARCH_CONTRAINT = () => {
            return this.searchCriteria.isTouched();
          };
      }

      ngOnInit() {
        super.ngOnInit();
        this.getPagedList();
      }

      selectIsin(e) {
        if (e.length != 0)
        {
          this.searchCriteria.Isin = e;
        }
        else
        {
          this.searchCriteria.Isin = null;
        }

      }

      /**
   * Get paginated result set of OPCVMs.
   * @param event
   */
  public getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._opcvmService
    .GetPagedList(this.pageIndex(), this.pageSize)
    .pipe(takeUntil(this._destroyed$))
    .subscribe(
      (response) => {
        this.isEmptyResults = false;
        this.listData.data = response.body;
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.updateLength(response.headers, this._opcvmService);
      },
      (err) => {
        this.listData.data = [];
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
    return event;
  }

  public applySearchCriteria(event?: PageEvent) {
    super.applySearchCriteria(event);
    if(this.searchCriteria.isTouched()){
      this._opcvmService
      .Search(this.searchCriteria, this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.listData.data = res.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(res.headers, this._opcvmService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    }else{
      this.getPagedList();
    }
  }

  transformCriteria() {
    return {
      Isin: this.searchCriteria.Isin ?? null,
      ValueDate: this.searchCriteria.ValueDate ?? null,
      FileName : "VLOpcvms.xlsx",
      OpcvmFieldsNameList : null
    };
  }
  Export() {
    const fieldsList =[{Label : 'GENERAL', SubModel : "VLOpcvm" }]
    const criteria = this.transformCriteria();
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export VL Opcvms",
        project : CONSTS.MARKET_PROJECT_NAME,
        FieldGroups: [
          {
            Label: "VL Opcvms",
            GroupName: FIELDSNAMELIST_SUFFIX,
            SubGroups: fieldsList,
          },
        ],
      },
      width: "70%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.downloadLoading = true;
        criteria.OpcvmFieldsNameList = result[0][FIELDSNAMELIST_SUFFIX];
        const model = Object.assign({}, criteria, ...result);
        this._opcvmService.Download(
          model,
          "VLOpcvms.xlsx"
        ).subscribe(
          (response) => {
            this.downloadLoading = false;
          },
          (err) => {
            this.snackBarNotification.open(err.Message);
          }
        );
        this.downloadLoading = false;
      }
    });
  }
}