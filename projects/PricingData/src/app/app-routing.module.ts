import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { FundingCurveComponent } from "./funding-curve/funding-curve.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { HomeComponent } from "./home/home.component";
import { FxForwardComponent } from "./fx-forward/fx-forward.component";
import { BamCurveComponent } from "./bam-curve/bam-curve.component";
import { TenorComponent } from "./tenor/tenor.component";
import { TenorConfigComponent } from "./tenor-config/tenor-config.component";
import { HelpComponent } from "./help/help.component";
import { JobMonitorComponent } from "./job-monitor/job-monitor.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { ClaimGuard } from "src/app/auth/_helpers/claim.guard";
import { LabelConfigComponent } from "src/app/core/ui/components/label-config/label-config.component";
import { environment } from "src/environments/environment";
import { CONSTS } from "src/environments/environment.consts";
import { TenorConfig } from "./tenor-config/models/tenorconfig.model";
import { ZeroCouponComponent } from "./zero-coupon/zero-coupon.component";
import { BamCurveExtendedComponent } from "./bam-curve-extended/bam-curve-extended.component";
import { BondSpreadSettingComponent } from "./bond-spread-setting/bond-spread-setting.component";
import { GlobalMarketSidebarComponent } from "src/app/modules/cdgk/business-workspace/components/global-markets/sidebar/global-market-sidebar.component";
import { DiscountedExchangeRateComponent } from "./discounted-exchange-rate/discounted-exchange-rate.component";
import { HistoryGenerationComponent } from "./history-generation/history-generation.component";
import { EuroBondZcSettingComponent } from "./euro-bond-zc-setting/euro-bond-zc-setting.component";

const routes: Routes = [
  {
    path: "old-pricing-data/funding-curve",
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
    path: "old-pricing-data/home",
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
    path: "old-pricing-data/fx-forward",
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
    path: "old-pricing-data/discounted-exchange-rates",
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
    path: "old-pricing-data/bond-spread",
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
    path: "old-pricing-data/bam-curve",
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
    path: "old-pricing-data/zero-coupon",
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
    path: "old-pricing-data/bam-curve-extended",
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
    path: "old-pricing-data/tenor",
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
    path: "old-pricing-data/tenor/config",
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
    path: "old-pricing-data/euro-bond-zc/config",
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
    path: "old-pricing-data/jobs",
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
    path: "old-pricing-data/history-generation",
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
    path: "old-pricing-data/help",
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
    path: "old-pricing-data/label-config",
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
  imports: [RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
