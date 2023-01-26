import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { FundingCurveComponent } from "./components/funding-curve/funding-curve.component";
import { SidebarComponent } from "./components/sidebar/sidebar.component";
import { HomeComponent } from "./components/home/home.component";
import { FxForwardComponent } from "./components/fx-forward/fx-forward.component";
import { BamCurveComponent } from "./components/bam-curve/bam-curve.component";
import { TenorComponent } from "./components/tenor/tenor.component";
import { TenorConfigComponent } from "./components/tenor-config/tenor-config.component";
import { HelpComponent } from "./components/help/help.component";
import { JobMonitorComponent } from "./components/job-monitor/job-monitor.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { ClaimGuard } from "src/app/auth/_helpers/claim.guard";
import { LabelConfigComponent } from "src/app/core/ui/components/label-config/label-config.component";
import { environment } from "src/environments/environment";
import { CONSTS } from "src/environments/environment.consts";
import { TenorConfig } from "./components/tenor-config/models/tenorconfig.model";
import { ZeroCouponComponent } from "./components/zero-coupon/zero-coupon.component";
import { BamCurveExtendedComponent } from "./components/bam-curve-extended/bam-curve-extended.component";
import { BondSpreadSettingComponent } from "./components/bond-spread-setting/bond-spread-setting.component";
import { GlobalMarketSidebarComponent } from "src/app/modules/cdgk/business-workspace/components/global-markets/sidebar/global-market-sidebar.component";
import { DiscountedExchangeRateComponent } from "./components/discounted-exchange-rate/discounted-exchange-rate.component";
import { HistoryGenerationComponent } from "./components/history-generation/history-generation.component";
import { EuroBondZcSettingComponent } from "./components/euro-bond-zc-setting/euro-bond-zc-setting.component";

const routes: Routes = [
  {
    path: "pricing-data/funding-curve",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: [],
      envurl: environment.PRICING_URL,
    },
    children: [
      {
        path: "",
        component: FundingCurveComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "pricing-data/home",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PRICING_PROJECT_NAME, areas: [] },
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
    path: "pricing-data/fx-forward",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: [],
      envurl: environment.PRICING_URL,
      entity: "FXForwardAudit",
    },
    children: [
      {
        path: "",
        component: FxForwardComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "pricing-data/discounted-exchange-rates",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: [],
      envurl: environment.PRICING_URL,
    },
    children: [
      {
        path: "",
        component: DiscountedExchangeRateComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "pricing-data/bond-spread",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: [],
      envurl: environment.PRICING_URL,
      entity: "",
    },
    children: [
      {
        path: "",
        component: BondSpreadSettingComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "pricing-data/bam-curve",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: [],
      envurl: environment.PRICING_URL,
      entity: "BamCurveAudit",
    },

    children: [
      {
        path: "",
        component: BamCurveComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "pricing-data/zero-coupon",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: [],
      envurl: environment.PRICING_URL,
      entity: "BamCurveZCAudit",
    },

    children: [
      {
        path: "",
        component: ZeroCouponComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "pricing-data/bam-curve-extended",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: [],
      envurl: environment.PRICING_URL,
      entity: "BamCurveExtendedAudit",
    },

    children: [
      {
        path: "",
        component: BamCurveExtendedComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "pricing-data/tenor",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: ["config"],
      envurl: environment.PRICING_URL,
    },

    children: [
      {
        path: "",
        component: TenorComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "pricing-data/tenor/config",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: ["config"],
      envurl: environment.PRICING_URL,
    },

    children: [
      {
        path: "",
        component: TenorConfigComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "pricing-data/euro-bond-zc/config",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: ["config"],
      envurl: environment.PRICING_URL,
    },

    children: [
      {
        path: "",
        component: EuroBondZcSettingComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "pricing-data/jobs",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PRICING_PROJECT_NAME, areas: ["config"] },
    children: [
      {
        path: "",
        component: JobMonitorComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "pricing-data/history-generation",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PRICING_PROJECT_NAME, areas: ["config"] },
    children: [
      {
        path: "",
        component: HistoryGenerationComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "pricing-data/help",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PRICING_PROJECT_NAME, areas: [] },
    children: [
      {
        path: "",
        component: HelpComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "pricing-data/label-config",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      path: environment.PRICING_URL + "/Configs",
      modelPath: environment.PRICING_URL + "/BaseModels",
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: ["config"],
    },
    children: [
      {
        path: "",
        component: LabelConfigComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "pricing-data-sidebar",
    component: SidebarComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { relativeLinkResolution: "legacy" })],
  exports: [RouterModule],
})
export class PricingDataRoutingModule {}
