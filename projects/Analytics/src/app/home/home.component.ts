import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";

@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"],
})
export class HomeComponent implements OnInit {
  constructor(private sss: SidebarStateService, private router: Router) {}

  ngOnInit() {
    this.sss.setIsNavDisabled(false);
  }

  navigateTo(route) {
    this.router.navigate(route);
  }
}
