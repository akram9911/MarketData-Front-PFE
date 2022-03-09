import { Component, OnInit } from "@angular/core";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";

@Component({
  selector: "app-global-markets",
  templateUrl: "./global-markets.component.html",
  styleUrls: ["./global-markets.component.scss"],
})
export class GlobalMarketsComponent implements OnInit {
  constructor(private sss: SidebarStateService) {}

  ngOnInit(): void {
    this.sss.setIsNavDisabled(false);
  }
}
