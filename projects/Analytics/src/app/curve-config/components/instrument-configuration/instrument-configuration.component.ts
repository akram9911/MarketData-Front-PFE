import { Component, OnInit } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { EnumToArrayPipe } from "src/app/core/common";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { UpdateBondCurveComponent } from "../../wizards/update-configuration/instrument-dialogs/update-bond-curve/update-bond-curve.component";
import { UpdateFxforwardCurveTypeComponent } from "../../wizards/update-configuration/instrument-dialogs/update-fxforward-curve-type/update-fxforward-curve-type.component";
import { UpdateSpecificConfigComponent } from "../specific-config/dialogs/update-specific-config/update-specific-config.component";
import { UpdateSwapCurveComponent } from "../../wizards/update-configuration/instrument-dialogs/update-swap-curve/update-swap-curve.component";
import { AddInstrumentConfigComponent } from "./dialogs/add-instrument-config/add-instrument-config.component";
import { DetailsInstrumentComponent } from "./dialogs/details-instrument/details-instrument.component";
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
  displayColumns = [
    "Name",
    "Desk",
    "Instrument",
    "Folder",
    "ConfigurationID",
    "IsDefault",
    "Operations",
  ];
  specificDisplayColumns = [
    "Name",
    "Desk",
    "Instrument",
    "ConfigurationID",
    "IsDefault",
    "Operations",
  ];
  instruments = InstrumentMap;
  isLoadingResults = false;
  globalConfigs = [];
  specificConfigs = [];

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
        this.globalConfigs = res.filter(
          (i) => i.CurveConfigurationType !== "DealsIds"
        );
        this.specificConfigs = res.filter(
          (i) => i.CurveConfigurationType === "DealsIds"
        );
        this.isLoadingResults = false;
      },
      (err) => {
        this.globalConfigs = [];
        this.specificConfigs = [];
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
        width: "80%",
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

  AddCurveType(element: InstrumentConfiguration): void {
    const updateDialog = this.getUpdateDialog(element.Instrument);
    if (updateDialog != null) {
      this.dialog
        .open(updateDialog, {
          data: {
            element: null,
            update: false,
            instrument: element.ID,
          },
          width: "80%",
        })
        .afterClosed()
        .subscribe(() => {
          this.getAll();
        });
    }
  }

  DetailsConfigurations(element): void {
    this.dialog.open(DetailsInstrumentComponent, {
      data: {
        instrument: element,
      },
      width: "80%",
    });
  }

  getUpdateDialog(instrument): any {
    switch (instrument) {
      case "BondDeal":
        return UpdateBondCurveComponent;
      case "SwapDeal":
        return UpdateSwapCurveComponent;
      case "FxForwardDeal":
        return UpdateFxforwardCurveTypeComponent;
      default:
        return null;
    }
  }
}
