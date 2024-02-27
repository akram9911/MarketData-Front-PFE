import { Component, OnInit, ViewEncapsulation } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { Title } from "@angular/platform-browser";
import { of } from "rxjs";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { ValidateComponent } from "./dialogs/validate/validate.component";
import { Curve, Leg, PricingCurveType, Tenor } from "./models/enum";
import { SwapDealCurveType } from "./models/swap.model";
import { SwapDealCurveTypeService } from "./services/swap-deal-curve-type.service";

@Component({
  selector: "app-curve-configuration",
  templateUrl: "./curve-configuration.component.html",
  styleUrls: ["./curve-configuration.component.scss"],
})
export class CurveConfigurationComponent implements OnInit {
  swaps: MatTableDataSource<SwapDealCurveType>;
  curves = Curve;
  legs = Leg;
  tenors = Tenor;
  curveTypes = PricingCurveType;
  swapsDisplayCols = [
    "SwapKplusId",
    "Curve",
    "Leg",
    "Currency",
    "Tenor",
    "CurveType",
    "Name",
    "Operations",
  ];
  isLoading = false;
  errors;

  constructor(
    private swapConfigService: SwapDealCurveTypeService,
    private sss: SidebarStateService,
    private title: Title,
    private dialog: MatDialog
  ) {
    this.sss.setIsNavDisabled(false);
    this.title.setTitle("CDG Capital - Deal Curve Type Configuration");
  }

  ngOnInit(): void {
    this.swaps = new MatTableDataSource([]);
    this.getSwaps();
  }

  getSwaps() {
    this.swapConfigService.GetAll().subscribe((res) => {
      this.swaps.data = res;
    });
  }

  Validate(element) {
    this.dialog.open(ValidateComponent , {
      data : {
        element, dealType : "Swap"
      },
      width : "80%"

    });
  }
}
