import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { MenuNode } from 'src/app/core/ui/models/tree.model';
import { InternalCurveType } from '../common/enums.enum';
import { MarketDataJobHistorySearchCriteria } from '../jobs/models/market-data-job-history-criteria.model';
import { MarketDataJobHistory } from '../jobs/models/market-data-job-history.model';
import { MarketDataJobsHistoryService } from '../jobs/services/market-data-jobs-history.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  failedJobs : MarketDataJobHistory[] = []
  successfulJobs : MarketDataJobHistory[] = []

  displayedFailedJobs : MatTableDataSource<MarketDataJobHistory>
  displayedSuccessfulJobs : MatTableDataSource<MarketDataJobHistory>

  displayedColumns: string[] = [
    "Name",
    "Template",
    "StartDate",
    "EndDate",
    "Cancelled",
    "SingleRecurrence",
    "PeriodMinutes",
    "TimeoutMinutes",
    "Exception"
  ];

  constructor(private _sss : SidebarStateService,
    private _jobService : MarketDataJobsHistoryService) { }

  ngOnInit() {
    this._sss.setIsNavDisabled(false)
    this.getKpis()
  }

  getKpis(){
    let criteria = new MarketDataJobHistorySearchCriteria()
    criteria.pageSize = 99999999
    criteria.pageNo = 1
    criteria.isExceptionOccured = true
    criteria.extractionTemplate = null
    this._jobService.Search(criteria).subscribe(res => {
      this.failedJobs = res
      this.displayedFailedJobs = new MatTableDataSource(this.failedJobs.slice(0,5))
    })
    criteria.isExceptionOccured = false
    this._jobService.Search(criteria).subscribe(res => {
      this.successfulJobs = res
      console.log(res.slice(0,5))

      this.displayedSuccessfulJobs = new MatTableDataSource(res.slice(0,5))

    })
  }
}
