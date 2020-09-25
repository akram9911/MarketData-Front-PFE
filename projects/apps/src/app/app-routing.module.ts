import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { DealCheckComponent } from "./deal-check/deal-check.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { SolutionsComponent } from "./solutions/solutions.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { DealCheckerGuard } from "src/app/auth/_helpers/deal-checker.guard";
import { SolutionsSidebarComponent } from "./solutions-sidebar/solutions-sidebar.component";
import { BondPricerComponent } from './bond-pricer/bond-pricer.component';
import { BondPriceEvolutionComponent } from './bond-price-evolution/bond-price-evolution.component';

const routes: Routes = [
  {
    path: "analytics/home",
    component: HomeComponent,
  },
  {
    path: "solutions/deal-checker",
    component: DealCheckComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "analytics/sidebar",
    component: SidebarComponent,
  },
  {
    path: "solutions/home",
    component: SolutionsComponent,
  },
  {
    path: "solutions-sidebar",
    component: SolutionsSidebarComponent,
  },{
    path: "analytics/bond-pricer",
    component: BondPricerComponent,
  },{
    path: "analytics/bond-price-evolution",
    component: BondPriceEvolutionComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
