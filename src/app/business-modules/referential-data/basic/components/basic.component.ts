import { Component, OnInit, ViewChild } from "@angular/core";
import { BasicService, BondSubClassService, IndexationsService } from "../services/basic.service";
import {
  BasicServiceFactory,
  BasicTypes,
  BasicTypesMap,
} from "../services/basic-factory";
import { ActivatedRoute } from "@angular/router";
import { MatTableDataSource as MatTableDataSource } from "@angular/material/table";
import { MatDialog as MatDialog } from "@angular/material/dialog";
import { MatSnackBar as MatSnackBar } from "@angular/material/snack-bar";
import { PageEvent as PageEvent } from "@angular/material/paginator";
import { BasicModel } from "../../common/models/basic-model.model";
import { DetailsComponent } from "./dialogs/details/details.component";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { AddComponent } from "./dialogs/add/add.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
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
import { BasicAuditServiceFactory } from "../services/audit/basic_audit-factory";
import { AuditLabelService } from "src/app/core/resolvers/audit-resolver.resolver";
import { environment } from "src/environments/environment";
import { CONSTS } from "src/environments/environment.consts";

import { Tenor } from "../../Tenors/models/tenor.model";
import { TenorService } from "../../Tenors/services/tenor.service";
import { IndexationTenorService } from "../../IndexationTenor/services/indexationTenor.service";
import { IndexationTenor } from "../../IndexationTenor/models/indexationTenor.model";

@Component({
  selector: "app-basic",
  templateUrl: "./basic.component.html",
  styleUrls: ["./basic.component.scss"],
})
export class BasicComponent extends PswCRUDComponent {
  _basicService: BasicService;
  _basicAuditService;
  _basicType: BasicTypes;
  _basicTypesNames = BasicTypesMap;
  tenors : Tenor[] = [];

  constructor(
    private _serviceFactory: BasicServiceFactory,
    private _serviceAuditFactory: BasicAuditServiceFactory,
    route: ActivatedRoute,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    private _excelService: ExcelService,
    private auditLabelService: AuditLabelService,
    private _bondSubClassService : BondSubClassService,
    private _indexationsService : IndexationsService,
    private _tenorService: TenorService,
    private _indexationTenorService : IndexationTenorService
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
    // base ngOnInit
    super.ngOnInit();
    this.route.paramMap.subscribe((params) => {
      this._basicType = +params.get("type");
      if( this._basicType === BasicTypes.BondSubClass){
        this.displayedColumns = this.columns = [
          "ShortName",
          "Description",
          "Category",
          "Operations",
        ];

      }else if ( this._basicType === BasicTypes.Indexations){
        this.displayedColumns = this.columns = [
          "ShortName",
          "Description",
          "IndexPrincipal",
          "Operations",
        ];

      }
      else{
        this.displayedColumns = this.columns = [
          "ShortName",
          "Description",
          "Operations",
        ];

      }
      this.title = this._basicTypesNames.get(this._basicType);
      this._basicService = this._serviceFactory.Get(this._basicType);
      this._basicAuditService = this._serviceAuditFactory.Get(this._basicType);
      if (this._basicService || this._basicType === BasicTypes.BondSubClass ||this._basicType === BasicTypes.Indexations ) {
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
    if(this._basicType == BasicTypes.BondSubClass){
      this._bondSubClassService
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
    }else if(this._basicType == BasicTypes.Indexations)
    {
        this._indexationsService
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
    else{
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

  }


  Export() {
    if(this._basicType == BasicTypes.BondSubClass){
      this._bondSubClassService.Download( this.title+".xlsx").subscribe(
        (response) => {
          this.downloadLoading = false;
        },
        (err) => {
          console.log(err.Message);
        }
      );
    }
    else if (this._basicType == BasicTypes.Indexations)
    {
      this._indexationsService.Download( this.title+".xlsx").subscribe(
        (response) => {
          this.downloadLoading = false;
        },
        (err) => {
          console.log(err.Message);
        }
      );
     /* this._indexationsService.getAll().subscribe((res) => {
        this._excelService.exportAsExcelFile(
          res.map((x) => {
            return {
              ShortName: x.ShortName,
              Description: x.Description,
              IndexPrincipal : x.IndexPrincipal,
            };
          }),
          this.title
        );
      });*/
    }
    else
    {
      this._basicService.Download( this.title+".xlsx").subscribe(
        (response) => {
          this.downloadLoading = false;
        },
        (err) => {
          console.log(err.Message);
        }
      );
      /*this._basicService.getAll().subscribe((res) => {
        this._excelService.exportAsExcelFile(
          res.map((x) => {
            return {
              ShortName: x.ShortName,
              Description: x.Description,
            };
          }),
          this.title
        );
      });*/
    }
  }

  Details(element: any) {
    if (this._basicType == BasicTypes.Indexations)
    {
      let tenorSelection : Tenor[] = [];
      this._tenorService.GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        tenorSelection = res;
      });
      this._indexationTenorService
      .GetItems(element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        let item : number[] = [];
        this.tenors = [];
        res.map(({TenorID}) => item.push(TenorID));
        tenorSelection.map((tenor) => {
          if(item.includes(tenor.ID))
          {
            this.tenors.push(tenor);
          }
        });

        super.Dialog(
          {
            element,
            title: this.title,
            type: this._basicType,
            tenors : this.tenors
          },
          DetailsComponent,
          (result) => { }
        );
      });

     
    }
    else
    {
      super.Dialog(
        {
          element,
          title: this.title,
          type: this._basicType,
        },
        DetailsComponent,
        (result) => { }
      );
    }
  }

  Audit(element: any) {
    super.Dialog(
      {
        project: CONSTS.REFERENTIAL_PROJECT_NAME,
        entity: this.title + "Audit",
        service: this._basicAuditService,
        id: element.ID,
        title: this.title,
      },
      AuditComponent,
      (result) => {
        if (result  ) {
          switch (result.status){
            case DialogResponseStatus.Success:
            this.ShowNotification(NOTIFICATION_RESTORED_ELEMENT);
            this.getPagedList(null);
          }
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
        title: this.title,
        type: this._basicType,
      },
      EditComponent,
      (result) => {
        if (result  ) {
          switch (result.status){
            case DialogResponseStatus.Success:
            this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
            this.getPagedList(null);
          }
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
          service : this._basicService,
          type: this._basicType,
        },
        DeleteComponent,
        (result) => {
          if (result  ) {
            switch (result.status){
              case DialogResponseStatus.Success:
              this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
              this.getPagedList(null);
            }
          }
        }
      );
  }

  Add() {
    super.Dialog(
      { title: this.title, type: this._basicType },
      AddComponent,
      (result) => {
        if (result  ) {
          switch (result.status){
            case DialogResponseStatus.Success:
            this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
            this.getPagedList(null);
          }
        }
      }
    );
  }
}
