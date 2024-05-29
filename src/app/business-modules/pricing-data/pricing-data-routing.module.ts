import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { FundingCurveComponent } from "./funding-curve/components/funding-curve.component";
import { SidebarComponent } from "./sidebar/components/sidebar.component";
import { HomeComponent } from "./home/components/home.component";
import { FxForwardComponent } from "./fx-forward/components/fx-forward.component";
import { BamCurveComponent } from "./bam-curve/components/bam-curve.component";
import { TenorComponent } from "./tenor/components/tenor.component";
import { TenorConfigComponent } from "./tenor-config/components/tenor-config.component";
import { HelpComponent } from "./help/components/help.component";
import { JobMonitorComponent } from "./job-monitor/components/job-monitor.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { ClaimGuard } from "src/app/auth/_helpers/claim.guard";
import { LabelConfigComponent } from "src/app/core/ui/components/label-config/label-config.component";
import { environment } from "src/environments/environment";
import { CONSTS } from "src/environments/environment.consts";
import { TenorConfig } from "./tenor-config/models/tenorconfig.model";
import { ZeroCouponComponent } from "./zero-coupon/components/zero-coupon.component";
import { BamCurveExtendedComponent } from "./bam-curve-extended/components/bam-curve-extended.component";
import { BondSpreadSettingComponent } from "./bond-spread-setting/components/bond-spread-setting.component";
import { DiscountedExchangeRateComponent } from "./discounted-exchange-rate/components/discounted-exchange-rate.component";
import { HistoryGenerationComponent } from "./history-generation/components/history-generation.component";
import { EuroBondZcSettingComponent } from "./euro-bond-zc-setting/components/euro-bond-zc-setting.component";
import { GlobalMarketSidebarComponent } from "../business-workspace/components/global-markets/sidebar/global-market-sidebar.component";
import { AvailabilityGuard } from "src/app/auth/_helpers/availability.guard";
import { SwapCurveComponent } from "./swap-curve/components/swap-curve.component";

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
        title:"",
        canActivate: [AuthGuard, ClaimGuard],
        children: [
          {
            path: "funding-curve",
            component: FundingCurveComponent,
          },
          {
            path: "swap-curve",
            component: SwapCurveComponent,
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
  imports: [RouterModule.forRoot(routes, { })],
  exports: [RouterModule],
})
export class PricingDataRoutingModule {}
