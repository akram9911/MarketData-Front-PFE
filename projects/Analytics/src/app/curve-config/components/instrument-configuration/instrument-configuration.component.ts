import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { EnumToArrayPipe } from "src/app/core/common";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { AddInstrumentConfigComponent } from "./dialogs/add-instrument-config/add-instrument-config.component";
import {
  Instrument,
  InstrumentConfiguration,
  InstrumentMap,
} from "./models/instrument-configuration.model";
import { InstrumentConfigurationService } from "./services/instrument-configuration.service";

@Component({
  selector: "app-instrument-configuration",
  templateUrl: "./instrument-configuration.component.html",
  styleUrls: ["./instrument-configuration.component.scss"],
})
export class InstrumentConfigurationComponent implements OnInit {
  instrumentConfigurations: InstrumentConfiguration[] = [];
  displayColumns = [
    "ID",
    "Name",
    "Desk",
    "Instrument",
    "Folder",
    "ConfigurationID",
    "IsDefault",
    "Operations",
  ];
  instruments = InstrumentMap;
  isLoadingResults = false;

  constructor(
    private instrumentConfigurationService: InstrumentConfigurationService,
    private dialog: MatDialog,
    private sss: SidebarStateService
  ) {
    this.sss.setIsNavDisabled(false);
  }

  ngOnInit(): void {
    this.getAll();
  }

  getAll(): void {
    this.isLoadingResults = true;
    this.instrumentConfigurationService.GetAll().subscribe(
      (res) => {
        this.instrumentConfigurations = res;
        this.isLoadingResults = false;
      },
      (err) => {
        this.instrumentConfigurations = [];
        this.isLoadingResults = false;
      }
    );
  }

  UpdateInstrumentConfiguration(element = null, update = false): void {
    this.dialog
      .open(AddInstrumentConfigComponent, {
        data: {
          element: element,
          update: update,
        },
        width: "60%",
      })
      .afterClosed()
      .subscribe((res) => {
        this.getAll();
      });
  }

  Delete(element): void {
    this.dialog
      .open(DeleteComponent, {
        data: {
          service: this.instrumentConfigurationService,
          id: element.ID,
        },
      })
      .afterClosed()
      .subscribe((res) => {
        this.getAll();
      });
  }
}
