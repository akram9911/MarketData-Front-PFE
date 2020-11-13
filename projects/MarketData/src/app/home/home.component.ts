import { Component, OnInit } from "@angular/core";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { Title } from "@angular/platform-browser";

@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"],
})
export class HomeComponent implements OnInit {
  constructor(private _sss: SidebarStateService,
              private title: Title) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(false);
    this.title.setTitle("CDG Capital - Market Data Dashboard");
  }
}
