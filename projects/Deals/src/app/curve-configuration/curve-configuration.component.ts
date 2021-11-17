import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { of } from 'rxjs';

@Component({
  selector: 'app-curve-configuration',
  templateUrl: './curve-configuration.component.html',
  styleUrls: ['./curve-configuration.component.scss'],
  encapsulation : ViewEncapsulation.None
})
export class CurveConfigurationComponent implements OnInit {
  count$ = of(NaN);
  constructor() { }

  ngOnInit(): void {
  }

}
