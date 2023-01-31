import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss']
})
export class MainComponent implements OnInit {

  constructor(private router : Router,private sss : SidebarStateService) { }

  ngOnInit(): void {
    this.sss.setIsNavDisabled(true)
  }

  navigateTo(route) {
    this.router.navigate(route);
  }

}
