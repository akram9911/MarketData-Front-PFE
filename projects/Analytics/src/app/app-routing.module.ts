import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { BondPricerComponent } from "./pricers/bond/bond-pricer.component";
import { HomeComponent } from "./home/home.component";
import { PnlBondComponent } from "./pnl/bond/pnl-bond.component";
import { PnlEquityComponent } from "./pnl/equity/pnl-equity.component";
import { PnlSwapComponent } from "./pnl/swap/pnl-swap.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { SwapPricerComponent } from "./pricers/swap/swap-pricer.component";
import { CCSPricerComponent } from "./pricers/ccs/ccs.component";
import { FxForwardPricerComponent } from "./pricers/fx-forward/fx-forward.component";
import { PnlFxForwardComponent } from "./pnl/fx-forward/pnl-fx-forward.component";
import { PnlFxSpotComponent } from "./pnl/fx-spot/pnl-fx-spot.component";
import { CurveConfigurationComponent } from "./curve-configuration/curve-configuration.component";
import { CashPnlComponent } from "./cash-pnl/cash-pnl.component";
import { FundingRateConfigComponent } from "./cash/funding-rate-config/funding-rate-config.component";
import { EffectiveFundingRateComponent } from "./cash/effective-funding-rate/effective-funding-rate.component";

const routes: Routes = [
  {
    path: "analytics/home",
    children: [
      {
        path: "",
        component: HomeComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "analytics/sidebar",
    component: SidebarComponent,
  },
  {
    path: "analytics/curve-config",
    children: [
      {
        path: "",
        component: CurveConfigurationComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "analytics/pricers",
    children: [
      {
        path: "ccs",
        component: CCSPricerComponent,
      },
      {
        path: "fx-forward",
        component: FxForwardPricerComponent,
      },
      {
        path: "bond",
        component: BondPricerComponent,
      },
      {
        path: "swap",
        component: SwapPricerComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },

  {
    path: "analytics/cash-pnl",
    children: [
      {
        path: "",
        component: CashPnlComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "analytics/funding-rate-config",
    children: [
      {
        path: "",
        component: FundingRateConfigComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "analytics/effective-funding-rate",
    children: [
      {
        path: "",
        component: EffectiveFundingRateComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "analytics/pnl",
    children: [
      {
        path: "swap",
        component: PnlSwapComponent,
      },
      {
        path: "bond",
        component: PnlBondComponent,
      },
      {
        path: "equity",
        component: PnlEquityComponent,
      },
      {
        path: "fx-forward",
        component: PnlFxForwardComponent,
      },
      {
        path: "fx-spot",
        component: PnlFxSpotComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
