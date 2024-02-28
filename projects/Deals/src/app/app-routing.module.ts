import { SeedComponent } from "./seed/seed.component";
import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { BondsComponent } from "./bonds/bonds.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { EquityComponent } from "./equity/equity.component";
import { FxforwardsComponent } from "./fxforwards/fxforwards.component";
import { FxspotsComponent } from "./fxspots/fxspots.component";
import { SwapsComponent } from "./swaps/swaps.component";
import { ReposComponent } from "./repos/repos.component";
import { InterbankComponent } from "./interbank/interbank.component";
import { JobsComponent } from "./jobs/jobs.component";
import { HelpComponent } from "./help/help.component";
import { BasicComponent } from "./basic/basic.component";
import { ClaimGuard } from "src/app/auth/_helpers/claim.guard";
import { LabelConfigComponent } from "src/app/core/ui/components/label-config/label-config.component";
import { environment } from "src/environments/environment";
import { CurveConfigurationComponent } from "./curve-configuration/curve-configuration.component";
import { DealsHubComponent } from "./deals-hub/deals-hub.component";
import { GlobalMarketSidebarComponent } from "src/app/business-modules/business-workspace/components/global-markets/sidebar/global-market-sidebar.component";

const routes: Routes = [
  {
    path: "deals/home",
    title:"deals/home",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [] },
    children: [
      {
        path: "",
        component: HomeComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "deals-sidebar",
    component: GlobalMarketSidebarComponent,
  },
  {
    path: "deals/bonds",
    title:"deals/bonds",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [], envurl: environment.DEALS_API_URL },
    children: [
      {
        path: "",
        component: BondsComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "deals/hub",
    title:"deals/hub",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [], envurl: environment.DEALS_API_URL },
    children: [
      {
        path: "",
        component: DealsHubComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "deals/equity",
    canActivate: [AuthGuard, ClaimGuard],
    title: "deals/equity",
    data: { project: "deals", areas: [], envurl: environment.DEALS_API_URL },
    children: [
      {
        path: "",
        component: EquityComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "deals/fxforwards",
    title:"deals/fxforwards",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [], envurl: environment.DEALS_API_URL },
    children: [
      {
        path: "",
        component: FxforwardsComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "deals/fxspots",
    title: "deals/fxspots",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [], envurl: environment.DEALS_API_URL },
    children: [
      {
        path: "",
        component: FxspotsComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "deals/swaps",
    title: "deals/swaps",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [], envurl: environment.DEALS_API_URL },
    children: [
      {
        path: "",
        component: SwapsComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "deals/repos",
    title:"deals/repos",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [], envurl: environment.DEALS_API_URL },
    children: [
      {
        path: "",
        component: ReposComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "deals/iams",
    title:"deals/iams",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [], envurl: environment.DEALS_API_URL },
    children: [
      {
        path: "",
        component: InterbankComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "deals/jobs",
    title: "deals/jobs",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: ["config"] },
    children: [
      {
        path: "",
        component: JobsComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "deals/curve-configuration",
    title:"deals/curve-configuration",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: ["config"] },
    children: [
      {
        path: "",
        component: CurveConfigurationComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "deals/seed",
    title:"deals/seed",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: ["seed", "seedexport"] },
    children: [
      {
        path: "",
        component: SeedComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "deals/help",
    title:"deals/help",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [] },
    children: [
      {
        path: "",
        component: HelpComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "deals/label-config",
    title:"deals/label-config",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      path: environment.DEALS_API_URL + "/Configs",
      modelPath: environment.DEALS_API_URL + "/BaseModels",
      project: "deals",
      areas: ["config"],
    },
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
  },
  {
    path: "deals/basic/:type",
    title:"deals/basic/:type",
    canActivate: [AuthGuard],
    children: [
      {
        path: "",
        component: BasicComponent,
      },
      {
        path: "",
        component: GlobalMarketSidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {})],
  exports: [RouterModule],
})
export class AppRoutingModule {}
