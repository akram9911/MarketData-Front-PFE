import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CONFIGURATIONS, DESKS } from './models/configuration.model';

@Component({
  selector: 'app-curve-config',
  templateUrl: './curve-config.component.html',
  styleUrls: ['./curve-config.component.scss']
})
export class CurveConfigComponent implements OnInit {
  isLoadingResults  = false;
  desks  = DESKS
  configurations = CONFIGURATIONS

  constructor(private dialog : MatDialog) { }

  ngOnInit(): void {
  }

  addDesk() : void {

  }



}
