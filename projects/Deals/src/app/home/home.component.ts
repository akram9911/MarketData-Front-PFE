import { Component, OnInit, ViewChild } from '@angular/core';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { BondService } from '../bonds/services/bond.service';
import { EquityService } from '../equity/services/equity.service';
import { Validation } from '../common/validation.model';
import { ValidationService } from '../common/services/validation.service';
import { DealsJobHistory } from '../jobs/models/deals-job-history.model';
import { DealsJobHistoryService } from '../jobs/services/deals-job-history.service';
import { DEFAULT_PAGE_SIZE } from 'src/app/core/common/consts';
import { HttpHeaders } from '@angular/common/http';
import { DetailsComponent as BondDetailsComponent } from "../bonds/dialogs/details/details.component";
import { DetailsComponent as EquityDetailsComponent } from "../equity/dialogs/details/details.component";
import { HomeService } from './services/home.service';
import { Bond } from '../bonds/models/bond.model';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  isEmptyResults: boolean = false;
  failedJobs: DealsJobHistory[] = [];
  successfulJobs: DealsJobHistory[] = [];
  listData: MatTableDataSource<Validation>;
  bondCount = 0;
  equityCount = 0;
  isLoadingResults: boolean = true;
  lastValidations: MatTableDataSource<Validation>;
  validationCols = [
    "KplusId",
    "EntityName",
    "Message",
    "Folder",
    "Operations"
  ];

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
  entity : any;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;

  constructor(
    private _sss : SidebarStateService,
    private _bondService : BondService,
    private _equityService : EquityService,
    private _homeService : HomeService,
    private _validationService : ValidationService,
    private _jobService : DealsJobHistoryService,
    private dialog: MatDialog
    )

    {
    this._sss.setIsNavDisabled(false)
  }

  ngOnInit() {
    this.initCount();
    this.getKpis()
    this.getPagedList(null);
  }

  initCount()
  {
    this._bondService.Count().subscribe(res =>
      this.bondCount = res
      );

    this._equityService.Count().subscribe(res =>
      this.equityCount = res
      );
  }


  getKpis() {
    this._jobService.GetAll().subscribe(res => {
      this.failedJobs = res.filter(x => x.Exception != null);
      this.successfulJobs = res.filter(x => x.Exception == null);
    });
  }

  /**
   * Get paginated result set of Bond Deal.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._validationService.GetPagedList(this.pageIndex(), this.pageSize).subscribe(
      response => {
        console.log(response);
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource(response.body);
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.updateLength(response.headers);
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
      this._validationService.GetAll().subscribe(data => {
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

  Refresh(element : Validation)
  {
    // console.log(element);
     this._homeService.RefreshByKplusId(element.KplusId, element.EntityName).subscribe(res =>
      {
        console.log(res);
     });
  }

  Details(element: Validation) {
     /* console.log(element.EntityName);
      this._homeService.GetByKplusId(element.KplusId, element.EntityName).subscribe(res =>
      {
         console.log(res);
         this.entity = res;
      });*/
      var dialogRef;
      switch(element.EntityName)
      {
        case "BondDeal" :
          dialogRef = this.dialog.open(BondDetailsComponent, {
             data: {
               element: element,
               source : "home"
             },
             width: "40%",
             height: "80%"
            });
            break;
          case "EquityDeal" :
            dialogRef = this.dialog.open(EquityDetailsComponent, {
              data: {
                element: element,
                source : "home"
              },
              width: "40%",
              height: "80%"
             });
             break;
      }



      dialogRef.afterClosed().subscribe(result => {
          if (result === 1) {
            this.getPagedList(null);
          }
        });


  }

}
