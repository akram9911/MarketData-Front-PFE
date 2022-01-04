import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { InstrumentConfigurationComponent } from "./components/instrument-configuration/instrument-configuration.component";
import { UpdateCommonComponent } from "./dialogs/update-common/update-common.component";
import { CONFIGURATIONS, DESKS } from "./models/configuration.model";

@Component({
  selector: "app-curve-config",
  templateUrl: "./curve-config.component.html",
  styleUrls: ["./curve-config.component.scss"],
})
export class CurveConfigComponent implements OnInit {
  isLoadingResults = false;
  desks = DESKS;
  configurations = CONFIGURATIONS;

  constructor(private dialog: MatDialog) {}

  ngOnInit(): void {}

  UpdateCommon(element = null, update = false, type): void {
    this.dialog.open(UpdateCommonComponent, {
      data: {
        element: element,
        type: type,
        update: update,
      },
      width : '60%'
    });
  }

  DeleteCommon(element = null, update = false, type): void {
    this.dialog.open(UpdateCommonComponent, {
      data: {
        element: element,
        type: type,
        update: update,
      },
      width : '60%'
    });
  }

  InstrumentConfiguration(): void {
    this.dialog.open(InstrumentConfigurationComponent, {
      width: "80%",
    });
  }
}
