import { Component, OnInit } from '@angular/core';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  ngOnInit(): void {
    this._sss.setIsNavDisabled(false)
  }
  title = 'Data';
  constructor(private _sss : SidebarStateService){
  }
}
