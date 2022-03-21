import { Component, OnInit } from "@angular/core";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { ActivationStart, Router } from "@angular/router";
@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"],
})
export class HomeComponent implements OnInit {
  constructor(private _sss: SidebarStateService, private router: Router) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(true);
  }

  navigateTo(route) {
    this.router.navigate(route);
  }
}
