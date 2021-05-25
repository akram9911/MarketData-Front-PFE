import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";

@Component({
  selector: "app-overview",
  templateUrl: "./overview.component.html",
  styleUrls: ["./overview.component.scss"],
})
export class OverviewComponent implements OnInit {
  constructor(private sss: SidebarStateService, private router: Router) {}

  ngOnInit(): void {
    this.sss.setIsNavDisabled(false);
  }
  navigateTo(route) {
    this.router.navigate(route);
  }
}
