import { Component, OnInit, ViewChild } from "@angular/core";
import { ExportType } from "mat-table-exporter";
import { SecurityClaim } from "./models/security-claim.model";
import { SecurityClaimService } from "./services/security-claim.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import {
  ClaimProjectService,
  ClaimAreaService,
  ClaimOperationService
} from "../claims/services/claim.service";
import {
  ClaimOperation,
  ClaimProject,
  ClaimArea
} from "../claims/models/claim.model";
import { merge, forkJoin, of } from 'rxjs';
import { AddComponent } from './dialogs/add/add.component';
import { EditComponent } from './dialogs/edit/edit.component';
import { DeleteComponent } from './dialogs/delete/delete.component';
import { HttpHeaders } from '@angular/common/http';
import { DEFAULT_PAGE_SIZE } from 'src/app/core/common/consts';
import { DataComponent } from './dialogs/data/data.component';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: "app-security-claims",
  templateUrl: "./security-claims.component.html",
  styleUrls: ["./security-claims.component.scss"]
})
export class SecurityClaimsComponent implements OnInit {
  exportTypes = ExportType;

  //Data Table Props
  listData: MatTableDataSource<SecurityClaim>;
  isLoadingResults: boolean = true;
  isEmptyResults: boolean = false;
  displayedColumns: string[] = [
    "Id",
    "Project",
    "Area",
    "Operation",
    "Datas",
    "Operations"
  ];

  expanded: boolean = false;

  operations: ClaimOperation[] = [];
  projects: ClaimProject[] = [];
  areas: ClaimArea[] = [];


  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  length = 0;
  pageSize = DEFAULT_PAGE_SIZE;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;

  constructor(
    private _scService: SecurityClaimService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _claimProjectService: ClaimProjectService,
    private _claimAreaService: ClaimAreaService,
    private _claimOperationService: ClaimOperationService
  ) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(false);
    this.titleService.setTitle("CDG Capital - Security Claims");
    this.getPagedList(null)

  }



  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._scService
    .GetPagedList(this.pageIndex(), this.pageSize)
    .subscribe(
      res => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource<SecurityClaim>(res.body.sort((a,b) => a.Id > b.Id ? 1 : -1));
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
      this._scService.GetAll().subscribe(data => {
        this.length = data.length;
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

  applyFilter(filterValue) {
    this.listData.filter = filterValue.trim().toLowerCase();
  }

  Details(element: SecurityClaim) {}

  Audit(element: SecurityClaim) {
    // const dialogRef = this.dialog.open(AuditComponent, {
    //   data: {
    //     element: element
    //   },
    //   width: "80%"
    // });
    // dialogRef.afterClosed().subscribe(result => {
    //   if (result === 1) {
    //     this.getPagedList(null);
    //     this.showNotification("Tenor restored");
    //   }
    // });
  }

  Edit(element: SecurityClaim) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: {
        element : element
      },
      width: "40%"
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  Delete(element: SecurityClaim) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
        element : element
      },
      width: "40%"
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }else if(result == -1){
        console.log("Datas couldn't be deleted !")
      }
    });
  }

  Add() {
      const dialogRef = this.dialog.open(AddComponent, {
       data: {
       },
       width: "40%"
     });
     dialogRef.afterClosed().subscribe(result => {
       if (result === 1) {
         this.getPagedList(null);
       }
     });
  }

  Data() {
    const dialogRef = this.dialog.open(DataComponent, {
     data: {
     },
     width: "60%",
     height : "70%"
   });
   dialogRef.afterClosed().subscribe(result => {
     if (result === 1) {
       this.getPagedList(null);
     }
   });
}
}
