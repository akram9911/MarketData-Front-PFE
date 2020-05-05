import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { FundingCurveComponent } from "./funding-curve/funding-curve.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { HomeComponent } from "./home/home.component";
import { FxForwardComponent } from "./fx-forward/fx-forward.component";
import { BamCurveComponent } from "./bam-curve/bam-curve.component";
import { TenorComponent } from "./tenor/tenor.component";
import { TenorConfigComponent } from "./tenor-config/tenor-config.component";
import { HelpComponent } from "./help/help.component";
import { JobMonitorComponent } from "./job-monitor/job-monitor.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";

const routes: Routes = [
  {
    path: "pricing-data/funding-curve",
    component: FundingCurveComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "pricing-data/home",
    component: HomeComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "pricing-data/fx-forward",
    component: FxForwardComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "pricing-data/bam-curve",
    component: BamCurveComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "pricing-data/tenor",
    component: TenorComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "pricing-data/tenor/config",
    component: TenorConfigComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "pricing-data/jobs",
    component: JobMonitorComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "pricing-data/help",
    component: HelpComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "pricing-data-sidebar",
    component: SidebarComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
