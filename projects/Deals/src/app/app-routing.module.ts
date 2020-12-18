import { SeedComponent } from './seed/seed.component';
import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { SidebarComponent } from './sidebar/sidebar.component';
import { BondsComponent } from './bonds/bonds.component';
import { AuthGuard } from 'src/app/auth/_helpers/auth.guard';
import { EquityComponent } from './equity/equity.component';
import { FxforwardsComponent } from './fxforwards/fxforwards.component';
import { FxspotsComponent } from './fxspots/fxspots.component';
import { SwapsComponent } from './swaps/swaps.component';
import { ReposComponent } from './repos/repos.component';
import { InterbankComponent } from './interbank/interbank.component';
import { JobsComponent } from './jobs/jobs.component';
import { DealsGuard } from 'src/app/auth/_helpers/deals.guard';
import { HelpComponent } from './help/help.component';
import { BasicComponent } from './basic/basic.component';

const routes: Routes = [
  {
    path: "deals/home",
    component: HomeComponent,
    canActivate: [AuthGuard,DealsGuard]
  },
  {
    path: "deals-sidebar",
    component: SidebarComponent
  },
  {
    path: "deals/bonds",
    component: BondsComponent,
    canActivate : [AuthGuard,DealsGuard]
  },
  {
    path: "deals/equity",
    component: EquityComponent,
    canActivate : [AuthGuard,DealsGuard]
  },
  {
    path: "deals/fxforwards",
    component: FxforwardsComponent,
    canActivate : [AuthGuard,DealsGuard]
  },
  {
    path: "deals/fxspots",
    component: FxspotsComponent,
    canActivate : [AuthGuard,DealsGuard]
  },
  {
    path: "deals/swaps",
    component: SwapsComponent,
    canActivate : [AuthGuard,DealsGuard]
  },
  {
    path: "deals/repos",
    component: ReposComponent,
    canActivate : [AuthGuard,DealsGuard]
  },
  {
    path: "deals/iams",
    component: InterbankComponent,
    canActivate : [AuthGuard,DealsGuard]
  },
  {
    path: "deals/jobs",
    component: JobsComponent,
    canActivate : [AuthGuard,DealsGuard]
  },
  {
    path: "deals/seed",
    component: SeedComponent,
    canActivate : [AuthGuard,DealsGuard]
  },
  {
    path: "deals/help",
    component: HelpComponent,
    canActivate : [AuthGuard,DealsGuard]
  },
  {
    path: "deals/basic/:type",
    component: BasicComponent,
    canActivate: [AuthGuard],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
