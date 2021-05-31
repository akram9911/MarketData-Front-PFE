import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { DealCheckComponent } from "./deal-check/deal-check.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { DealCheckerGuard } from "src/app/auth/_helpers/deal-checker.guard";

const routes: Routes = [

  {
    path: "solutions/deal-checker",
    canActivate: [AuthGuard],
    children : [
      {
        path : '',
        component : DealCheckComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },

  {
    path: "solutions/home",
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
    path: "solutions-sidebar",
    component: SidebarComponent,
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
