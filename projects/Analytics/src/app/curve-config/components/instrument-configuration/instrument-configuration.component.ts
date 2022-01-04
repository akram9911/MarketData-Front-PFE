import { Component, OnInit } from "@angular/core";
import {
  InstrumentConfiguration,
  INSTRUMENT_CONFIGURATIONS,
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
    "Desk",
    "Instrument",
    "Folder",
    "ConfigurationID",
    "IsDefault",
  ];
  constructor(
    private instrumentConfigurationService: InstrumentConfigurationService
  ) {}

  ngOnInit(): void {
    this.getAll();
  }

  getAll(): void {
    /* this.instrumentConfigurationService.GetAll().subscribe(res => {
      this.instrumentConfigurations = res
    }, err => {
      this.instrumentConfigurations = []
    }) */
    this.instrumentConfigurations = INSTRUMENT_CONFIGURATIONS;
  }
}
