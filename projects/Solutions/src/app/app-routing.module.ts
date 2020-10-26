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
    component: DealCheckComponent,
    canActivate: [AuthGuard],
  },

  {
    path: "solutions/home",
    component: HomeComponent,
  },
  {
    path: "solutions-sidebar",
    component: SidebarComponent,
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
