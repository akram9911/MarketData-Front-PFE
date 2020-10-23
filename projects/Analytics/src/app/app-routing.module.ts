import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { BondPriceEvolutionComponent } from "./bond-price-evolution/bond-price-evolution.component";
import { BondPricerComponent } from "./bond-pricer/bond-pricer.component";
import { HomeComponent } from "./home/home.component";
import { SidebarComponent } from "./sidebar/sidebar.component";

const routes: Routes = [
  {
    path: "analytics/home",
    component: HomeComponent,
  },
  {
    path: "analytics/sidebar",
    component: SidebarComponent,
  },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
