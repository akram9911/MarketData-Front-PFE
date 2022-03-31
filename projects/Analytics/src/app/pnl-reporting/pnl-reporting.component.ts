import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-pnl-reporting',
  templateUrl: './pnl-reporting.component.html',
  styleUrls: ['./pnl-reporting.component.scss']
})
export class PnlReportingComponent implements OnInit {
  isLoading = false
  expanded = false
  constructor() { }

  ngOnInit(): void {
  }

}
