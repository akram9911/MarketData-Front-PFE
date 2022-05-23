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
import { CashPnlComponent } from "./cash/cash-pnl/cash-pnl.component";
import { FundingRateConfigComponent } from "./cash/funding-rate-config/funding-rate-config.component";
import { EffectiveFundingRateComponent } from "./cash/effective-funding-rate/effective-funding-rate.component";
import { CashJobsComponent } from "./cash/cash-jobs/cash-jobs.component";
import { CurveConfigComponent } from "./curve-config/curve-config.component";
import { CurveTypeConfigComponent } from "./curve-config/components/curve-type-config/curve-type-config.component";
import { SwapCurveTypeComponent } from "./curve-config/components/swap-curve-type/swap-curve-type.component";
import { InstrumentConfigurationComponent } from "./curve-config/components/instrument-configuration/instrument-configuration.component";
import { BondCurveTypeComponent } from "./curve-config/components/bond-curve-type/bond-curve-type.component";
import { CurveTenorConfigComponent } from "./curve-config/components/curve-tenor-config/curve-tenor-config.component";
import { FxforwardCurveTypeComponent } from "./curve-config/components/fxforward-curve-type/fxforward-curve-type.component";
import { CommonComponent } from "./curve-config/components/common/common.component";
import { GlobalMarketSidebarComponent } from "src/app/modules/cdgk/business-workspace/components/global-markets/sidebar/global-market-sidebar.component";
import { BondValuation } from "./valuation/bond-valuation/models/bond-valuation.model";
import { BondValuationComponent } from "./valuation/bond-valuation/bond-valuation.component";
import { FxForwardValuationComponent } from "./valuation/fxforward-valuation/fxforward-valuation.component";
import { SwapValuationComponent } from "./valuation/swap-valuation/swap-valuation.component";
import { ValuationJobsComponent } from "./valuation/valuation-jobs/valuation-jobs.component";
import { PnlReportingComponent } from "./pnl-reporting/pnl-reporting.component";
import { JobsComponent } from "./curve-config/jobs/jobs.component";
import { LabelConfigComponent } from "src/app/core/ui/components/label-config/label-config.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { CONSTS } from "src/environments/environment.consts";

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
        component: CommonComponent,
      },
      {
        path: "instrument",
        component: CurveConfigComponent,
      },
      {
        path: "jobs",
        component: JobsComponent,
      },
      {
        path: "curve-type",
        component: CurveTypeConfigComponent,
      },
      {
        path: "curve-tenor",
        component: CurveTenorConfigComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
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
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "platform-reporting",
    children: [
      {
        path: "bond-valuation",
        component: BondValuationComponent,
      },
      {
        path: "fxforward-valuation",
        component: FxForwardValuationComponent,
      },
      {
        path: "swap-valuation",
        component: SwapValuationComponent,
      },
      {
        path: "jobs",
        component: ValuationJobsComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "pnl-reporting",
    children: [
      {
        path: "",
        component: PnlReportingComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "analytics/cash",
    children: [
      {
        path: "pnl",
        component: CashPnlComponent,
      },
      {
        path: "funding-rate-config",
        component: FundingRateConfigComponent,
      },
      {
        path: "effective-funding-rate",
        component: EffectiveFundingRateComponent,
      },
      {
        path: "jobs",
        component: CashJobsComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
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
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "cash/label-config",
    children: [
      {
        path: "",
        component: LabelConfigComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
    canActivate: [AuthGuard],
    data: {
      project: CONSTS.CASH_PROJECT_NAME,
    },
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
