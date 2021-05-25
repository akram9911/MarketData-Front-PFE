import { Component, Input, OnInit } from '@angular/core';
import { GraphHelpers } from "src/app/core/graphs/graph-helpers";


@Component({
  selector: 'app-line-chart',
  templateUrl: './line-chart.component.html',
  styleUrls: ['./line-chart.component.scss']
})
export class LineChartComponent implements OnInit {

  isLoading = true;

  gradient = true;
  xAxis = true;
  yAxis = true;
  grdient = true;
  timeline = false;
  view: any[] = [1300, 300];
  colorScheme = {
    domain: ["#106d60"],
  };
  xAxisTicks = [];
  @Input() series: any[] = [];
  SelectedSeries = "Rate";
  rateData = [];
  discountFactorData = [];
  SeriesDisabled = false;
  rateChecked = true;

  xtickformat = GraphHelpers.xTickDateFormat;

  constructor() { }

  ngOnInit(): void {
  }

}
