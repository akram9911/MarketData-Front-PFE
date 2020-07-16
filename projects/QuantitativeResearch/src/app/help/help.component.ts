import { Component, OnInit } from "@angular/core";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';

@Component({
  selector: "app-help",
  templateUrl: "./help.component.html",
  styleUrls: ["./help.component.scss"]
})
export class HelpComponent implements OnInit {
  constructor(private _titleService: Title,
    private _sss : SidebarStateService) {}

  ngOnInit() {
    this._titleService.setTitle("CDG Capital - Quantitative Research Help");
    this._sss.setIsNavDisabled(false)
  }
}
