import { Component, OnInit } from '@angular/core';
import { MatCarouselSlide, MatCarouselSlideComponent } from '@ngmodule/material-carousel';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  constructor(private _sss : SidebarStateService,
    private router : Router) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(false)
  }

  navigateTo(route){
    this.router.navigate(route)
  }
}
