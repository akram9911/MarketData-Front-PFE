import { Component, OnInit } from "@angular/core";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";

@Component({
  selector: "app-import-curve",
  templateUrl: "./import-curve.component.html",
  styleUrls: ["./import-curve.component.scss"],
})
export class ImportCurveComponent implements OnInit {
  isLoading = false;
  criteria = {
    Curve: "BAM",
    TradeDate: new Date(),
    ForceUpdate: false,
  };

  constructor(private sss: SidebarStateService) {
    this.sss.setIsNavDisabled(false);
  }

  ngOnInit(): void {}

  uploadedfiles(ev) {
    console.log(ev);
  }

  submit(): void {}
}
