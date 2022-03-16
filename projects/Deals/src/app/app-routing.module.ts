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
import { LabelResolverService } from "src/app/core/resolvers/label-resolver.service";
import { CurveConfigurationComponent } from "./curve-configuration/curve-configuration.component";
import { GlobalMarketSidebarComponent } from "src/app/modules/cdgk/business-workspace/components/global-markets/sidebar/global-market-sidebar.component";

const routes: Routes = [
  {
    path: "deals/home",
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
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [], envurl: environment.DEALS_API_URL },
    resolve: {
      labels: LabelResolverService,
    },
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
    path: "deals/equity",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [], envurl: environment.DEALS_API_URL },
    resolve: {
      labels: LabelResolverService,
    },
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
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [], envurl: environment.DEALS_API_URL },
    resolve: {
      labels: LabelResolverService,
    },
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
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [], envurl: environment.DEALS_API_URL },
    resolve: {
      labels: LabelResolverService,
    },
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
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [], envurl: environment.DEALS_API_URL },
    resolve: {
      labels: LabelResolverService,
    },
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
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [], envurl: environment.DEALS_API_URL },
    resolve: {
      labels: LabelResolverService,
    },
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
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [], envurl: environment.DEALS_API_URL },
    resolve: {
      labels: LabelResolverService,
    },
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
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
