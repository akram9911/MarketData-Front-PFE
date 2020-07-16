import { Component, OnInit } from '@angular/core';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  ngOnInit(): void {
    this._sidebarStateService.setIsNavDisabled(false);
  }
  title = 'ReferentialData';


  constructor(private _sidebarStateService : SidebarStateService){
    
  }
  
}
