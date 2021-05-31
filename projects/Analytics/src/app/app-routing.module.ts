import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { BondPriceEvolutionComponent } from "./bond-price-evolution/bond-price-evolution.component";
import { BondPricerComponent } from "./bond-pricer/bond-pricer.component";
import { HomeComponent } from "./home/home.component";
import { SidebarComponent } from "./sidebar/sidebar.component";

const routes: Routes = [
  {
    path: "analytics/home",
    children : [
      {
        path : '',
        component : HomeComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
  {
    path: "analytics/sidebar",
    component: SidebarComponent,
  }
  ,{
    path: "analytics/bond-pricer",
    children : [
      {
        path : '',
        component : BondPricerComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },{
    path: "analytics/bond-price-evolution",
    children : [
      {
        path : '',
        component : BondPriceEvolutionComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
