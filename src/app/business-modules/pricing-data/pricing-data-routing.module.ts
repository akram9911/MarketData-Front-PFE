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
import { DiscountedExchangeRateComponent } from "./components/discounted-exchange-rate/discounted-exchange-rate.component";
import { HistoryGenerationComponent } from "./components/history-generation/history-generation.component";
import { EuroBondZcSettingComponent } from "./components/euro-bond-zc-setting/euro-bond-zc-setting.component";
import { GlobalMarketSidebarComponent } from "../business-workspace/components/global-markets/sidebar/global-market-sidebar.component";
import { AvailabilityGuard } from "src/app/auth/_helpers/availability.guard";

const routes: Routes = [
  {
    path: "pricing-data",
    canActivate: [],
    data: {
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: [],
      envurl: environment.PRICING_URL,
    },
    children: [
      {
        path: "",
        canActivate: [AuthGuard, ClaimGuard],
        children: [
          {
            path: "funding-curve",
            component: FundingCurveComponent,
          },
          {
            path: "home",
            component: HomeComponent,
          },
          {
            path: "fx-forward",
            component: FxForwardComponent,
            data: {
              project: CONSTS.PRICING_PROJECT_NAME,
              areas: [],
              envurl: environment.PRICING_URL,
              entity: "FXForwardAudit",
            },
          },
          {
            path: "discounted-exchange-rates",
            component: DiscountedExchangeRateComponent,
          },
          {
            path: "bond-spread",
            component: BondSpreadSettingComponent,
          },
          {
            path: "bam-curve",
            component: BamCurveComponent,
            data: {
              project: CONSTS.PRICING_PROJECT_NAME,
              areas: [],
              envurl: environment.PRICING_URL,
              entity: "BamCurveAudit",
            },
          },
          {
            path: "zero-coupon",
            component: ZeroCouponComponent,
            data: {
              project: CONSTS.PRICING_PROJECT_NAME,
              areas: [],
              envurl: environment.PRICING_URL,
              entity: "BamCurveZCAudit",
            },
          },
          {
            path: "bam-curve-extended",
            component: BamCurveExtendedComponent,
            data: {
              project: CONSTS.PRICING_PROJECT_NAME,
              areas: [],
              envurl: environment.PRICING_URL,
              entity: "BamCurveExtendedAudit",
            },
          },
          {
            path: "tenor",
            component: TenorComponent,
            data: {
              project: CONSTS.PRICING_PROJECT_NAME,
              areas: ["config"],
              envurl: environment.PRICING_URL,
            },
          },
          {
            path: "tenor/config",
            component: TenorConfigComponent,
            data: {
              project: CONSTS.PRICING_PROJECT_NAME,
              areas: ["config"],
              envurl: environment.PRICING_URL,
            },
          },
          {
            path: "euro-bond-zc/config",
            component: EuroBondZcSettingComponent,
            data: {
              project: CONSTS.PRICING_PROJECT_NAME,
              areas: ["config"],
              envurl: environment.PRICING_URL,
            },
          },
          {
            path: "jobs",
            component: JobMonitorComponent,
            data: {
              project: CONSTS.PRICING_PROJECT_NAME,
              areas: ["config"],
              envurl: environment.PRICING_URL,
            },
          },
          {
            path: "history-generation",
            component: HistoryGenerationComponent,
            data: {
              project: CONSTS.PRICING_PROJECT_NAME,
              areas: ["config"],
              envurl: environment.PRICING_URL,
            },
          },
          {
            path: "help",
            component: HelpComponent,
          },
          {
            path: "label-config",
            component: LabelConfigComponent,
            data: {
              path: environment.PRICING_URL + "/Configs",
              modelPath: environment.PRICING_URL + "/BaseModels",
              project: CONSTS.PRICING_PROJECT_NAME,
              areas: ["config"],
            },
          },
          {
            path: "",
            component: SidebarComponent,
            outlet: "sidebar",
          },
        ],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { relativeLinkResolution: "legacy" })],
  exports: [RouterModule],
})
export class PricingDataRoutingModule {}
