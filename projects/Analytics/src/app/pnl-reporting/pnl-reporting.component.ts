import { Component, OnInit } from '@angular/core';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';

@Component({
  selector: 'app-pnl-reporting',
  templateUrl: './pnl-reporting.component.html',
  styleUrls: ['./pnl-reporting.component.scss']
})
export class PnlReportingComponent implements OnInit {
  isLoading = false
  expanded = false
  constructor(private sss : SidebarStateService) {
    this.sss.setIsNavDisabled(false)
   }

  ngOnInit(): void {
  }

}
