import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";

@Component({
  selector: "app-solutions",
  templateUrl: "./solutions.component.html",
  styleUrls: ["./solutions.component.scss"],
})
export class SolutionsComponent implements OnInit {
  constructor(private sss: SidebarStateService, private router: Router) {}

  ngOnInit(): void {
    this.sss.setIsNavDisabled(false);
  }

  navigateTo(route) {
    this.router.navigate(route);
  }
}
