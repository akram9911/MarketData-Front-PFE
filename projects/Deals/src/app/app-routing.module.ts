import { SeedComponent } from "./seed/seed.component";
import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { BondsComponent } from "./bonds/bonds.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { EquityComponent } from "./equity/equity.component";
import { FxforwardsComponent } from "./fxforwards/fxforwards.component";
import { FxspotsComponent } from "./fxspots/fxspots.component";
import { SwapsComponent } from "./swaps/swaps.component";
import { ReposComponent } from "./repos/repos.component";
import { InterbankComponent } from "./interbank/interbank.component";
import { JobsComponent } from "./jobs/jobs.component";
import { DealsGuard } from "src/app/auth/_helpers/deals.guard";
import { HelpComponent } from "./help/help.component";
import { BasicComponent } from "./basic/basic.component";
import { ClaimGuard } from "src/app/auth/_helpers/claim.guard";
import { LabelConfigComponent } from "src/app/core/ui/components/label-config/label-config.component";
import { environment } from "src/environments/environment";
import { LabelResolverService } from "src/app/core/resolvers/label-resolver.service";

const routes: Routes = [
  {
    path: "deals/home",
    component: HomeComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [] },
  },
  {
    path: "deals-sidebar",
    component: SidebarComponent,
  },
  {
    path: "deals/bonds",
    component: BondsComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [], envurl : environment.DEALS_API_URL },
    resolve: {
      labels: LabelResolverService
    }
  },
  {
    path: "deals/equity",
    component: EquityComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [] , envurl : environment.DEALS_API_URL},
    resolve: {
      labels: LabelResolverService
    }
  },
  {
    path: "deals/fxforwards",
    component: FxforwardsComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [] , envurl : environment.DEALS_API_URL},
    resolve: {
      labels: LabelResolverService
    }
  },
  {
    path: "deals/fxspots",
    component: FxspotsComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [] , envurl : environment.DEALS_API_URL},
    resolve: {
      labels: LabelResolverService
    }
  },
  {
    path: "deals/swaps",
    component: SwapsComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [] , envurl : environment.DEALS_API_URL},
    resolve: {
      labels: LabelResolverService
    }
  },
  {
    path: "deals/repos",
    component: ReposComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [] , envurl : environment.DEALS_API_URL},
    resolve: {
      labels: LabelResolverService
    }
  },
  {
    path: "deals/iams",
    component: InterbankComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [] , envurl : environment.DEALS_API_URL},
    resolve: {
      labels: LabelResolverService
    }
  },
  {
    path: "deals/jobs",
    component: JobsComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: ['config'] },
  },
  {
    path: "deals/seed",
    component: SeedComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: ["seed", "seedexport"] },
  },
  {
    path: "deals/help",
    component: HelpComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "deals", areas: [] },
  },
  {
    path: "deals/label-config",
    component: LabelConfigComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      path: environment.DEALS_API_URL + "/Configs",
      modelPath: environment.DEALS_API_URL + "/BaseModels",
      project: "deals",
      areas: ['config'],
    },
  },
  {
    path: "deals/basic/:type",
    component: BasicComponent,
    canActivate: [AuthGuard],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
