import { Component, OnInit, ViewChild } from '@angular/core';
import { DealsJob } from './models/deals-job.model';
import { MatTableDataSource, MatPaginator, MatSort, PageEvent, MatDialog, MatSnackBar } from '@angular/material';
import { ExportType } from 'mat-table-exporter';
import { DealsJobService } from './services/deals-job.service';
import { Title } from '@angular/platform-browser';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { HistoryComponent } from './dialogs/history/history.component';
import { BasicCRUDComponent } from 'src/app/core/ui/components/basic-crud/basic-crud.component';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-jobs',
  templateUrl: './jobs.component.html',
  styleUrls: ['./jobs.component.scss']
})
export class JobsComponent extends BasicCRUDComponent  {
  errors

  constructor(
    private _jobService: DealsJobService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private snackBarNotification: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Deals Jobs";
    this.displayedColumns =[
      "Name",
      "StartDate",
      "EndDate",
      "PeriodMinutes",
      "Operations"
    ];
    this.IsPagedComponent = false;
  }

  ngOnInit() {
    super.ngOnInit();
    this.getAll();
  }

  /**
   * Get paginated result set of BAM Curve.
   * @param event
   */
  getAll() {
    this.isLoadingResults = true;

    this._jobService.GetPagedList(1,10).subscribe(
      response => {
        this.isEmptyResults = false;
        this.listData.data = response.body;
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
      },
      err => {
        this.listData.data = [];
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
  }


  Details(element : DealsJob){
    /* const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element,
      },
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getAll();
      }
    }); */
  }

  History(element : DealsJob){
     const dialogRef = this.dialog.open(HistoryComponent, {
      data: {
        element: element,
      },
      width: "80%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  RunManually(element : DealsJob){
   /*  let query = new MarketDataManualQuery()
    query.jobName = element.EndUserFriendlyName
    query.isImmediate = true
    query.executionDateTime = new Date()
    this._jobService.RunManually(query).subscribe(res => {
      this.getAll()
      setTimeout(() => (this.getAll()),60000);
    },err => {
      this.errors = err
    }) */
  }

  Reschedule(element : DealsJob){
    /* const dialogRef = this.dialog.open(RescheduleComponent, {
      data: {
        element: element,
      },
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getAll();
      }
    }); */
  }


}
